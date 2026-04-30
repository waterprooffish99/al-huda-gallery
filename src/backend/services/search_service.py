"""
Search Service Module

Provides intelligent semantic search capabilities for the Al Huda Gallery application.
Supports multilingual queries and maps natural language to the hybrid data model.
"""

import re
import json
from typing import List, Dict, Any, Tuple
from dataclasses import dataclass
from enum import Enum
import logging
from difflib import SequenceMatcher
import unicodedata

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class Language(Enum):
    EN = "en"
    UR = "ur"
    AR = "ar"
    FA = "fa"

@dataclass
class SearchQuery:
    """Represents a parsed search query with extracted entities."""
    original_query: str
    language: Language
    categories: List[str]
    colors: List[str]
    keywords: List[str]
    min_demand_score: int = 1
    max_demand_score: int = 10

class SearchService:
    """Intelligent search service with multilingual NLP capabilities."""

    def __init__(self):
        """Initialize the search service with multilingual mappings."""
        self.categories_map = {
            Language.EN: {
                "casual": ["casual", "everyday", "daily", "simple", "basic", "comfortable"],
                "festive": ["festive", "party", "celebration", "special", "occasion", "event", "festival"],
                "bridal": ["bridal", "wedding", "bride", "ceremony", "formal", "grooming"],
                "traditional": ["traditional", "classic", "heritage", "authentic", "cultural", "customary", "conventional"],
                "modern": ["modern", "contemporary", "trendy", "fashionable", "stylish", "new", "innovative"]
            },
            Language.UR: {
                "casual": ["روزمرہ", "آسان", "ڈیلی", "آرام دہ", "سادہ"],
                "festive": ["تقریبات", "جشن", "خوشی", "مبارکباد", "تہوار"],
                "bridal": ["دلہن", "شادی", "بیاہ", "رخصتی", "نکاح"],
                "traditional": ["روایتی", "قدیم", "سنت", "مروجہ", "اوصاف"],
                "modern": ["جدید", "نئی", "تازہ", "ٹرینڈی", "جواہر"]
            },
            Language.AR: {
                "casual": ["غير رسمي", "كل يوم", "يومي", "بسيط", "مريح"],
                "festive": ["احتفالي", "حفل", " Celebration", "مناسبة", "حدث"],
                "bridal": ["عروس", "زفاف", "زواج", " خطوبة", " رسم"],
                "traditional": ["تقليدي", "قديم", " تراث", "معتاد", "عرف"],
                "modern": ["حديث", "معاصر", "عصري", "متطور", "جديد"]
            },
            Language.FA: {
                "casual": ["روزمزه", "روزانه", "ساده", "راحت", "معمولی"],
                "festive": ["جشن", "مهمانی", "مراسم", "مناسبت", "رویداد"],
                "bridal": ["عروس", " wedding", " ازدواج", "عروسی", " مراسم"],
                "traditional": ["سنتی", "قدیمی", "ارث", "سنت", "رسوم"],
                "modern": ["مدرن", "معاصر", "نوین", "پیشرفته", "جدید"]
            }
        }

        self.colors_map = {
            Language.EN: {
                "burgundy": ["burgundy", "red", "crimson", "wine", "ruby", "maroon"],
                "emerald": ["emerald", "green", "jade", "forest", "olive", "teal"],
                "amber": ["amber", "yellow", "gold", "honey", "citrus", "orange"],
                "white": ["white", "ivory", "cream", "off-white", "snow", "blanc"],
                "black": ["black", "dark", "midnight", "ebony", "charcoal", "onyx"],
                "navy": ["navy", "blue", "sapphire", "azure", "ocean", "indigo"],
                "gold": ["gold", "golden", "yellow", "amber", "metallic", "luxury"]
            },
            Language.UR: {
                "burgundy": ["سرخ", "لال", "خون", "شرابی", "مروں", "مہگا"],
                "emerald": ["زمرد", "سبز", "ہری", "جیمز", "پارس", "لعل"],
                "amber": ["کہربا", "پیلا", "سورج", "شہد", "نارنجی", "سنہرا"],
                "white": ["سفید", "چمک", "دودھ", "سوج", "ہلکا", "چمکیلا"],
                "black": ["سیاہ", "کالا", "تاریک", "سیاہی", "چمکیلا", "گہرا"],
                "navy": ["نیوی", "نیلا", "آبی", "سیپائر", "آسمان", "انڈیگو"],
                "gold": ["سونا", "سنہرا", "تیزاب", "کانسی", "روشن", " luxury"]
            },
            Language.AR: {
                "burgundy": ["بورجوندي", "أحمر", " قرمز", "نبيذي", " рубيني", " مارون"],
                "emerald": ["زمردي", "أخضر", " ياقوتي", "غابي", "زيتوني", "فيروزي"],
                "amber": ["عنبي", "أصفر", "ذهبي", "عسلي", "حمضي", "برتقالي"],
                "white": ["أبيض", "ivor", "كريما", "أوف وايت", "ثلجي", "ابيض"],
                "black": ["أسود", "داكن", "منتصف الليل", "سمر", "فحمي", " اونكس"],
                "navy": ["كحلي", "أزرق", "ياقوتي", "سماوي", "محيطي", "نيلي"],
                "gold": ["ذهبي", "ذهبي", "أصفر", "عنبي", "معدني", "فخامة"]
            },
            Language.FA: {
                "burgundy": ["بورگوندی", "قرمز", "سرخ", "شسته", "یاقوت", "ارغوانی"],
                "emerald": ["زمرد", "سبز", "فیروزه", "جنگلی", "زیتونی", "آبی"],
                "amber": ["کهربایی", "زرد", "طلایی", "عسلی", "مرتی", "نارنجی"],
                "white": ["سفید", "سرو", "کرم", "خام", "برفی", "روشن"],
                "black": ["سیاه", "تیره", "نیمه شب", "آبنوس", "ذغال", "اُنیکس"],
                "navy": ["کتانی", "آبی", "یاقوت", "آسمانی", "اقیانوسی", "نیلی"],
                "gold": ["طلایی", "طلایی", "زرد", "کهربایی", "فلزی", "لاجوردی"]
            }
        }

        # Special mappings for cultural terms
        self.cultural_mappings = {
            "mirror": ["mirror", "mirrors", "sheesha", "sheesha kaam", "mirror work", "glass work", "กระจک", "กระจک کام"],
            "work": ["work", "kaam", "embroidery", "kadam", "绣花", "embroidered", "thread work", "needle work"]
        }

    def detect_language(self, query: str) -> Language:
        """Detect the language of the query based on character ranges."""
        # Count characters in different Unicode ranges
        arabic_chars = len(re.findall(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]', query))
        urdu_chars = len(re.findall(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]', query))
        persian_chars = len(re.findall(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]', query))

        # Simple heuristic based on character counts
        if arabic_chars > urdu_chars and arabic_chars > persian_chars:
            return Language.AR
        elif urdu_chars > arabic_chars and urdu_chars > persian_chars:
            return Language.UR
        elif persian_chars > arabic_chars and persian_chars > urdu_chars:
            return Language.FA
        else:
            return Language.EN

    def normalize_text(self, text: str) -> str:
        """Normalize text for comparison."""
        # Normalize unicode characters
        normalized = unicodedata.normalize('NFKD', text.lower())
        # Remove diacritics and other marks
        normalized = ''.join(c for c in normalized if unicodedata.category(c) != 'Mn')
        return normalized.strip()

    def extract_entities(self, query: str) -> SearchQuery:
        """Extract categories, colors, and keywords from the query."""
        lang = self.detect_language(query)
        normalized_query = self.normalize_text(query)

        categories = []
        colors = []
        keywords = []

        # Extract categories based on language
        for category, keywords_list in self.categories_map[lang].items():
            for keyword in keywords_list:
                if keyword.lower() in normalized_query:
                    categories.append(category)
                    break

        # Extract colors based on language
        for color, keywords_list in self.colors_map[lang].items():
            for keyword in keywords_list:
                if keyword.lower() in normalized_query:
                    colors.append(color)
                    break

        # Handle special cultural terms like "mirrors" -> "mirror work"
        for cultural_term, mappings in self.cultural_mappings.items():
            if cultural_term.lower() in normalized_query:
                keywords.extend(mappings)

        # Add original query as keywords if no specific entities were found
        if not categories and not colors:
            keywords.extend(normalized_query.split())

        return SearchQuery(
            original_query=query,
            language=lang,
            categories=categories,
            colors=colors,
            keywords=keywords
        )

    def calculate_similarity(self, query: str, dress: Dict[str, Any]) -> float:
        """Calculate similarity score between query and dress."""
        score = 0.0
        normalized_query = self.normalize_text(query)

        # Check title similarity
        title = self.normalize_text(dress.get('title', {}).get(str(self.detect_language(query)), ''))
        if title:
            score += SequenceMatcher(None, normalized_query, title).ratio() * 0.4

        # Check if categories match
        if dress.get('category') in query.lower():
            score += 0.3

        # Check if colors match
        dress_colors = [c.lower() for c in dress.get('colors', [])]
        for color in dress_colors:
            if color in normalized_query:
                score += 0.2

        # Boost for demand score
        demand_score = dress.get('demand_score', 1)
        score += (demand_score / 10.0) * 0.1

        return min(score, 1.0)

    def search(self, dresses: List[Dict[str, Any]], query: str, limit: int = 20) -> List[Dict[str, Any]]:
        """
        Perform semantic search on dresses based on the query.

        Args:
            dresses: List of dress objects to search through
            query: Natural language search query
            limit: Maximum number of results to return

        Returns:
            List of matching dresses sorted by relevance and demand score
        """
        logger.info(f"Performing search for query: '{query}'")

        parsed_query = self.extract_entities(query)
        results_with_scores = []

        for dress in dresses:
            # Apply filters based on extracted entities
            match_score = 0

            # Category matching
            if parsed_query.categories:
                if dress.get('category') in parsed_query.categories:
                    match_score += 0.3
                else:
                    # Lower the score if category doesn't match
                    continue

            # Color matching
            if parsed_query.colors:
                dress_colors = [c.lower() for c in dress.get('colors', [])]
                matched_colors = [c for c in parsed_query.colors if c in dress_colors]
                if matched_colors:
                    match_score += 0.2 * len(matched_colors) / len(parsed_query.colors)

            # Keyword matching in title/description
            if parsed_query.keywords:
                title = dress.get('title', {}).get(parsed_query.language.value, '').lower()
                description = dress.get('description', {}).get(parsed_query.language.value, '').lower() if dress.get('description') else ''

                for keyword in parsed_query.keywords:
                    if keyword in title:
                        match_score += 0.2
                    if keyword in description:
                        match_score += 0.1

            # Calculate similarity score
            similarity = self.calculate_similarity(parsed_query.original_query, dress)
            total_score = match_score + similarity * 0.3

            if total_score > 0:
                # Boost score by demand_score to prioritize trending items
                demand_boost = dress.get('demand_score', 1) / 10.0
                final_score = total_score + demand_boost * 0.2

                results_with_scores.append((dress, final_score))

        # Sort by score (descending) and then by demand_score (descending)
        results_with_scores.sort(key=lambda x: (x[1], x[0].get('demand_score', 0)), reverse=True)

        # Return only the dress objects, limited by the specified limit
        results = [dress for dress, score in results_with_scores[:limit]]

        logger.info(f"Search returned {len(results)} results out of {len(dresses)} total dresses")
        return results

# Global instance of the service
search_service = SearchService()

def get_search_service() -> SearchService:
    """Get the global search service instance."""
    return search_service