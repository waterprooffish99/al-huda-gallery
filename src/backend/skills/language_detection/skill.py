"""
Language Detection Skill for Al Huda Gallery AI Agent

Implements robust logic that identifies if a customer is speaking Urdu, Persian, Arabic, or English.
Returns the correct Locale code for the UI.
"""

import re
from typing import Dict, List, Tuple
from langdetect import detect, DetectorFactory
from loguru import logger

from .. import BaseSkill


# Set seed for consistent language detection
DetectorFactory.seed = 0


class LanguageDetectionSkill(BaseSkill):
    """Skill for detecting the language of customer messages."""

    # Language code mapping to our supported locales
    SUPPORTED_LANGUAGES = {
        'en': ['en', 'eng'],  # English
        'ur': ['ur', 'urd'],  # Urdu
        'ar': ['ar', 'ara'],  # Arabic
        'fa': ['fa', 'fas', 'per'],  # Persian/Farsi
    }

    # Common words/phrases for each language to help with detection
    LANGUAGE_INDICATORS = {
        'ur': [
            'ہے', 'ہیں', 'کر', 'کیا', 'میں', 'ہو', 'اور', 'کو', 'ہم', 'تم', 'ہمارا', 'تمہارا',
            'کہ', 'کہا', 'کہتے', 'ہوتا', 'ہوتی', 'ہوتے', 'رہا', 'رہی', 'رہے', 'جاتا', 'جاتی', 'جاتے'
        ],
        'ar': [
            'هو', 'هم', 'و', 'في', 'على', 'أن', 'من', 'إلى', 'مع', 'كل', 'كان', 'يكون', 'هل', 'ماذا',
            'أين', 'من', 'إذا', 'إذن', 'قد', 'سي', 'كان', 'كانت', 'كما', 'مثل', 'غير', 'جميع'
        ],
        'fa': [
            'است', 'هست', 'می', 'را', 'و', 'در', 'به', 'از', 'که', 'كه', 'این', 'آن', 'برای', 'بر',
            'هم', 'چه', 'چی', 'چطور', 'کجاست', 'کیست', 'بود', 'بودم', 'بودی', 'بودن', 'همه', 'بعضی'
        ],
        'en': [
            'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one',
            'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how', 'its', 'may', 'new', 'now', 'old'
        ]
    }

    def __init__(self):
        """Initialize the language detection skill."""
        pass

    async def execute(self, text: str) -> str:
        """
        Detect the language of the given text.

        Args:
            text: The text to analyze for language detection

        Returns:
            The locale code ('en', 'ur', 'ar', or 'fa') or 'en' as default
        """
        if not text or not text.strip():
            logger.warning("Empty text provided for language detection")
            return 'en'  # Default to English

        # Clean the text
        cleaned_text = self._clean_text(text)

        # First try using the indicators approach for more accurate detection of our specific languages
        detected_lang = self._detect_by_indicators(cleaned_text)

        if detected_lang:
            logger.info(f"Language detected by indicators: {detected_lang}")
            return detected_lang

        # Fallback to statistical detection
        try:
            # Use langdetect library
            detected_code = detect(cleaned_text)
            mapped_code = self._map_language_code(detected_code)

            if mapped_code:
                logger.info(f"Language detected by statistical analysis: {mapped_code}")
                return mapped_code
        except Exception as e:
            logger.warning(f"Statistical language detection failed: {e}")

        # Second fallback: use character pattern detection for our specific languages
        try:
            detected_code = self._detect_by_character_patterns(cleaned_text)
            if detected_code:
                logger.info(f"Language detected by character patterns: {detected_code}")
                return detected_code
        except Exception as e:
            logger.warning(f"Character pattern language detection failed: {e}")

        # Final fallback: default to English
        logger.info("Language detection failed, defaulting to English")
        return 'en'

    def _detect_by_character_patterns(self, text: str) -> str:
        """Detect language based on character patterns specific to our languages."""
        # Define character ranges for each language
        arabic_unicode_range = r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]'
        persian_unicode_range = r'[\u0600-\u06FF\u200C-\u200D\u200E\u200F\u0750-\u077F]'  # Includes Persian-specific chars
        urdu_unicode_range = r'[\u0600-\u06FF\u200C-\u200D\u200E\u200F\u0750-\u077F]'    # Urdu shares Arabic script

        # Count characters in each range
        arabic_count = len(re.findall(arabic_unicode_range, text))
        persian_count = len(re.findall(persian_unicode_range, text))
        urdu_count = len(re.findall(urdu_unicode_range, text))

        # Specific characters that help distinguish Persian/Urdu from Arabic
        persian_specific = ['،', '؛', '؟']  # Persian punctuation
        urdu_specific = ['ۃ', 'ۃ', 'ۂ', 'ۃ']  # Some Urdu-specific characters

        persian_punct_count = sum(text.count(char) for char in persian_specific)
        urdu_char_count = sum(text.count(char) for char in urdu_specific)

        # Decision logic based on character counts
        if urdu_count > 0 and urdu_char_count > 0:
            return 'ur'  # Likely Urdu
        elif persian_count > 0 and persian_punct_count > 0:
            return 'fa'  # Likely Persian
        elif arabic_count > 0 and urdu_count == 0 and persian_count == 0:
            return 'ar'  # Likely Arabic
        elif urdu_count > 0:
            return 'ur'  # Urdu if no specific chars but has Arabic script
        elif persian_count > 0:
            return 'fa'  # Persian if no specific chars but has Persian script

        return None

    def _clean_text(self, text: str) -> str:
        """Clean the input text for better language detection."""
        # Remove URLs, email addresses, and phone numbers
        text = re.sub(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', '', text)
        text = re.sub(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', '', text)
        text = re.sub(r'[\+]?[1-9][\d]{0,15}', '', text)  # Phone numbers

        # Remove extra whitespace
        text = ' '.join(text.split())

        return text.strip()

    def _detect_by_indicators(self, text: str) -> str:
        """Detect language based on common words and character patterns."""
        text_lower = text.lower()

        # Count indicators for each language
        scores = {'ur': 0, 'ar': 0, 'fa': 0, 'en': 0}

        for lang, indicators in self.LANGUAGE_INDICATORS.items():
            for indicator in indicators:
                # Count occurrences of each indicator
                if indicator in text_lower:
                    # Use regex word boundaries to match whole words when possible
                    pattern = r'\b' + re.escape(indicator) + r'\b'
                    matches = len(re.findall(pattern, text_lower))
                    scores[lang] += matches

        # Also check for character patterns specific to each language
        arabic_pattern = r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]'
        persian_specific = r'[\u200C-\u200D\u200E]'  # Persian-specific characters
        urdu_specific = r'[\u067E\u0686\u0698\u06A9\u06AF\u06CC]'  # Urdu-specific Arabic characters

        if re.search(arabic_pattern, text):
            # Check if it's more likely Persian or Arabic or Urdu
            if re.search(persian_specific, text) or any(char in text for char in ['،', '؛']):
                scores['fa'] += 5
            elif re.search(urdu_specific, text):
                scores['ur'] += 5
            else:
                # If it's Arabic script, check if it contains Persian/Urdu specific characters
                scores['ar'] += 3

        # Find the language with highest score
        best_lang = max(scores, key=scores.get)
        best_score = scores[best_lang]

        # Only return if we have some confidence (score > 0)
        if best_score > 0:
            return best_lang

        return None

    def _map_language_code(self, code: str) -> str:
        """Map ISO language codes to our supported locales."""
        for locale, codes in self.SUPPORTED_LANGUAGES.items():
            if code in codes:
                return locale
        return None

    def get_skill_info(self) -> Dict[str, str]:
        """Get information about the language detection skill."""
        return {
            "name": "Language Detection Skill",
            "description": "Identifies if a customer is speaking Urdu, Persian, Arabic, or English",
            "function": "detect_language"
        }

    async def get_confidence_levels(self, text: str) -> Dict[str, float]:
        """Get confidence levels for each supported language."""
        scores = {'ur': 0, 'ar': 0, 'fa': 0, 'en': 0}

        # Calculate indicator-based scores
        text_lower = text.lower()
        for lang, indicators in self.LANGUAGE_INDICATORS.items():
            for indicator in indicators:
                if indicator in text_lower:
                    pattern = r'\b' + re.escape(indicator) + r'\b'
                    matches = len(re.findall(pattern, text_lower))
                    scores[lang] += matches

        # Normalize scores to 0-1 range
        total = sum(scores.values()) or 1
        normalized_scores = {lang: score / total for lang, score in scores.items()}

        return normalized_scores