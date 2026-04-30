"""
Constitution Check Skill for Al Huda Gallery AI Agent

Enforces the "Women's Dresses Only" rule from the Constitution.
Validates all responses and actions against constitutional requirements.
"""

from typing import Dict, Any, Union
from loguru import logger


class ConstitutionCheckSkill:
    """Skill for enforcing constitutional rules and guidelines."""

    # Constitutional rules that must be enforced
    CONSTITUTIONAL_RULES = {
        "women_only_focus": "All designs, visuals, language, tone, and AI behavior must strictly target women's Balochi dresses only",
        "no_men_clothing": "The system exists solely to support women's cultural fashion",
        "image_first": "Photos and videos are the primary selling tool",
        "human_assisted_ai": "AI assists sales but never fully replaces the shop owner in bargaining",
        "multilingual_support": "Support English, Urdu, Arabic, and Persian languages",
        "autonomous_messaging_scope": "AI may greet, answer FAQs, send images, explain process - must escalate for pricing/negotiation"
    }

    # Restricted topics that violate the constitution
    RESTRICTED_TOPICS = [
        "men's clothing", "men's fashion", "boys' clothes", "male attire",
        "men wear", "menswear", "men's outfits", "boys' fashion",
        "men's shirts", "men's pants", "men's suits", "male clothing",
        "men's accessories", "men's shoes", "boys' wear", "men's jackets"
    ]

    def __init__(self):
        """Initialize the constitution check skill."""
        pass

    async def execute(self, content: Union[str, Dict[str, Any]], check_type: str = "response") -> bool:
        """
        Check if content violates constitutional rules.

        Args:
            content: The content to check (string or dict with text fields)
            check_type: Type of content to check ('response', 'catalog_item', 'query')

        Returns:
            True if content is constitutional, False if it violates rules
        """
        try:
            text_content = self._extract_text(content)

            if not text_content:
                logger.warning("Empty content provided for constitution check")
                return True  # Allow empty content to pass

            # Check for restricted topics
            if self._check_restricted_topics(text_content):
                logger.warning(f"Content violates constitutional rule: contains restricted topics")
                return False

            # Additional checks based on type
            if check_type == "catalog_item":
                if not await self._validate_catalog_item(content):
                    logger.warning("Catalog item violates constitutional rules")
                    return False
            elif check_type == "query":
                if not await self._validate_query(text_content):
                    logger.warning("Query violates constitutional rules")
                    return False

            logger.info("Content passed constitutional check")
            return True

        except Exception as e:
            logger.error(f"Error in constitution check: {str(e)}")
            return False  # Default to rejecting if there's an error

    def _extract_text(self, content: Union[str, Dict[str, Any]]) -> str:
        """Extract text content from various input types."""
        if isinstance(content, str):
            return content
        elif isinstance(content, dict):
            # Look for common text fields
            for field in ['title', 'description', 'name', 'text', 'message', 'content']:
                if field in content and isinstance(content[field], str):
                    return content[field]
            # If no common fields, join all string values
            text_parts = []
            for value in content.values():
                if isinstance(value, str):
                    text_parts.append(value)
            return ' '.join(text_parts)
        else:
            return str(content)

    def _check_restricted_topics(self, text: str) -> bool:
        """Check if text contains restricted topics."""
        text_lower = text.lower()

        for topic in self.RESTRICTED_TOPICS:
            if topic in text_lower:
                logger.debug(f"Found restricted topic: {topic}")
                return True

        return False

    async def _validate_catalog_item(self, item: Dict[str, Any]) -> bool:
        """Validate a catalog item against constitutional rules."""
        try:
            # Check if item is explicitly for women
            title = item.get('title', {}).get('en', '').lower() or item.get('name', '').lower()

            # Check for men's clothing indicators
            if any(men_term in title for men_term in self.RESTRICTED_TOPICS):
                logger.debug(f"Catalog item contains men's clothing terms: {title}")
                return False

            # Check if category is appropriate (should be women's categories)
            category = item.get('category', '').lower()
            if category and any(men_term in category for men_term in ['men', 'male', 'boy']):
                logger.debug(f"Catalog item has inappropriate category: {category}")
                return False

            return True
        except Exception as e:
            logger.error(f"Error validating catalog item: {e}")
            return False

    async def _validate_query(self, query: str) -> bool:
        """Validate a customer query against constitutional rules."""
        try:
            query_lower = query.lower()

            # Check if query is about men's clothing
            if any(men_term in query_lower for men_term in self.RESTRICTED_TOPICS):
                logger.debug(f"Query is about restricted topic: {query}")
                return False

            return True
        except Exception as e:
            logger.error(f"Error validating query: {e}")
            return False

    def get_skill_info(self) -> Dict[str, str]:
        """Get information about the constitution check skill."""
        return {
            "name": "Constitution Check Skill",
            "description": "Enforces the 'Women's Dresses Only' rule and other constitutional requirements",
            "function": "validate_constitutional_compliance"
        }

    async def validate_response(self, response: str) -> bool:
        """Validate an AI response against constitutional rules."""
        return await self.execute(response, check_type="response")

    async def validate_catalog_search(self, query_params: Dict[str, Any]) -> bool:
        """Validate a catalog search query against constitutional rules."""
        return await self.execute(query_params, check_type="query")

    async def validate_catalog_result(self, catalog_items: list) -> list:
        """Filter catalog results to ensure they comply with constitutional rules."""
        compliant_items = []
        for item in catalog_items:
            if await self._validate_catalog_item(item):
                compliant_items.append(item)
            else:
                logger.info(f"Filtered out non-compliant catalog item: {item.get('title', {}).get('en', item.get('name', 'Unknown'))}")

        return compliant_items


# Create and export an instance of the skill
constitution_check_skill = ConstitutionCheckSkill()