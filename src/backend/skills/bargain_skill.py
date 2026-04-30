"""
Bargain Detection Skill for Al Huda Gallery

Detects bargain/negotiation intent in customer messages across multiple languages.
Triggers escalation when bargain intent is detected with high confidence.
"""

import re
from typing import Dict, List, Tuple, Optional
from enum import Enum
import logging

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class BargainIntentResult:
    """Result object for bargain intent detection."""

    def __init__(self, has_intent: bool, confidence: float, keywords_found: List[str], language_detected: str):
        self.has_intent = has_intent
        self.confidence = confidence
        self.keywords_found = keywords_found
        self.language_detected = language_detected


class BargainDetectionSkill:
    """Skill to detect bargain/negotiation intent in customer messages."""

    def __init__(self):
        self.bargain_keywords = {
            'en': [
                'price', 'pricing', 'cost', 'pay', 'payment', 'discount', 'bargain', 'deal',
                'negotiate', 'cheaper', 'less', 'reduce', 'offer', 'better price', 'discount',
                'kam karo', 'kam kar', 'less', 'lower', 'cut', 'slash', 'deal', 'bargain'
            ],
            'ur': [
                'قیمت', 'قیم', 'ادائیگی', 'ادا', 'چھوٹ', 'ڈسکاؤنٹ', 'سستا', 'حراج', 'مذاکرات',
                'کم', 'کم قیمت', 'کم کرو', 'کم کر', 'کم کر دو', 'کم کر دیں', 'کم کریں',
                'کم', 'کم کر', 'کم کرو', 'کم کر دیں', 'کم کر دو', 'کم کریں', 'کم کر', 'کم کرو'
            ],
            'ar': [
                'السعر', 'الأسعار', 'القيمة', 'الدفع', 'الخصم', 'nego', 'murkha', 'akhfan',
                'أقل', 'تقليل', 'تقليل السعر', 'خصم', 'تخفيض', 'صفقة', 'توصيل', 'أقل سعر',
                'khaf', 'nakil', 'taqil', 'takhfif', 'taqshish', 'wa3ad', 'tadil'
            ],
            'fa': [
                'قیمت', 'پرداخت', 'تخفیف', 'ارزان', 'مذاکره', 'معامله', 'کمتر', 'کاهش',
                'کم کن', 'کم کنید', 'کاهش قیمت', 'تخفیف', 'پیشنهاد', 'معامله', 'مذاکره',
                'kam kon', 'kam konid', 'takhfif', 'arzan', 'mazakere', 'ghimat', 'keymat'
            ]
        }

        # Confidence thresholds
        self.min_confidence_threshold = 0.7  # 70% confidence required to trigger escalation

    def detect_bargain_intent(self, message: str, language: Optional[str] = None) -> BargainIntentResult:
        """
        Detect bargain intent in customer message.

        Args:
            message: The customer message to analyze
            language: Optional language hint, if not provided will auto-detect

        Returns:
            BargainIntentResult containing detection results
        """
        if not message:
            return BargainIntentResult(False, 0.0, [], language or 'en')

        message_lower = message.lower()

        # If language not specified, try to auto-detect
        detected_language = language or self._detect_language(message)

        # Get keywords for the detected language and English fallback
        all_keywords = []
        if detected_language in self.bargain_keywords:
            all_keywords.extend(self.bargain_keywords[detected_language])
        # Always include English keywords as fallback
        all_keywords.extend(self.bargain_keywords['en'])

        # Find matching keywords
        matched_keywords = []
        for keyword in all_keywords:
            if keyword in message_lower:
                matched_keywords.append(keyword)

        # Calculate confidence based on number of matches and keyword importance
        confidence = self._calculate_confidence(matched_keywords, message_lower)

        # Determine if bargain intent is present based on confidence threshold
        has_intent = confidence >= self.min_confidence_threshold

        logger.info(f"Bargain detection: has_intent={has_intent}, confidence={confidence:.2f}, "
                   f"keywords={matched_keywords}, language={detected_language}")

        return BargainIntentResult(has_intent, confidence, matched_keywords, detected_language)

    def _detect_language(self, message: str) -> str:
        """
        Detect language based on character patterns in the message.

        Args:
            message: The message to analyze

        Returns:
            Detected language code (en, ur, ar, fa)
        """
        # Count characters in different Unicode ranges
        arabic_chars = len(re.findall(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]', message))
        urdu_chars = len(re.findall(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]', message))
        persian_chars = len(re.findall(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]', message))

        # Simple heuristic based on character counts
        if arabic_chars > urdu_chars and arabic_chars > persian_chars:
            return 'ar'
        elif urdu_chars > arabic_chars and urdu_chars > persian_chars:
            return 'ur'
        elif persian_chars > arabic_chars and persian_chars > urdu_chars:
            return 'fa'
        else:
            return 'en'

    def _calculate_confidence(self, matched_keywords: List[str], message_lower: str) -> float:
        """
        Calculate confidence score for bargain intent based on matched keywords.

        Args:
            matched_keywords: List of keywords found in the message
            message_lower: Lowercase version of the original message

        Returns:
            Confidence score between 0 and 1
        """
        if not matched_keywords:
            return 0.0

        # Calculate base confidence based on number of matches
        base_confidence = min(len(matched_keywords) * 0.25, 0.8)  # Max 80% from matches

        # Boost confidence for important keywords
        important_keywords = {
            'discount', 'bargain', 'deal', 'negotiate', 'cheaper', 'less',
            'کم کرو', 'کم کر', 'کم کن', 'کم کنید', 'takhfif', 'wa3ad',
            'डस्काउंट', 'छूट', 'कम करो', 'कम कर', 'कम करें', 'कम कीजिए'
        }

        important_matches = [kw for kw in matched_keywords if kw in important_keywords]
        important_boost = min(len(important_matches) * 0.2, 0.2)  # Max 20% boost

        # Calculate total confidence
        total_confidence = base_confidence + important_boost

        # Ensure confidence stays within bounds
        return min(total_confidence, 1.0)

    def execute(self, message: str, language: Optional[str] = None) -> BargainIntentResult:
        """
        Execute the bargain detection skill.

        Args:
            message: The customer message to analyze
            language: Optional language hint

        Returns:
            BargainIntentResult containing detection results
        """
        try:
            result = self.detect_bargain_intent(message, language)
            return result
        except Exception as e:
            logger.error(f"Error in bargain detection: {str(e)}")
            # Return safe default - no bargain intent detected
            return BargainIntentResult(False, 0.0, [], language or 'en')


class HandoverPacket:
    """Structure for handover packet sent to owner when bargain detected."""

    def __init__(self, customer_name: str, customer_phone: str, customer_language: str,
                 original_message: str, detected_keywords: List[str],
                 bargain_confidence: float, dress_image_url: str, dress_title: str):
        self.packet_id = self._generate_packet_id()
        self.customer = {
            "name": customer_name,
            "phone": customer_phone,
            "language": customer_language,
            "preferred_contact": "whatsapp"
        }
        self.request_context = {
            "original_message": original_message,
            "detected_keywords": detected_keywords,
            "bargain_confidence": bargain_confidence,
            "timestamp": self._get_current_timestamp()
        }
        self.dress_info = {
            "title": dress_title,
            "image_url": dress_image_url  # 3:4 Cloudinary thumbnail
        }
        self.metadata = {
            "triggered_by": "bargain_detection",
            "priority_level": self._determine_priority(bargain_confidence),
            "escalation_reason": "bargain_request"
        }

    def _generate_packet_id(self) -> str:
        """Generate a unique packet ID."""
        import uuid
        return str(uuid.uuid4())

    def _get_current_timestamp(self) -> str:
        """Get current timestamp in ISO format."""
        from datetime import datetime
        return datetime.utcnow().isoformat()

    def _determine_priority(self, confidence: float) -> str:
        """Determine priority level based on confidence."""
        if confidence >= 0.9:
            return "high"
        elif confidence >= 0.7:
            return "medium"
        else:
            return "low"

    def to_json(self) -> Dict:
        """Convert the handover packet to JSON format."""
        import json
        return {
            "packet_id": self.packet_id,
            "customer": self.customer,
            "request_context": self.request_context,
            "dress_info": self.dress_info,
            "metadata": self.metadata
        }


def get_bargain_skill():
    """Get a singleton instance of the bargain detection skill."""
    return BargainDetectionSkill()


# Test function for the skill
def test_bargain_detection():
    """Test the bargain detection skill with various inputs."""
    print("🧪 Testing Bargain Detection Skill...")

    skill = get_bargain_skill()

    test_messages = [
        ("Hello, can I get a discount?", "en"),
        ("کیا آپ چھوٹ دے سکتے ہیں؟", "ur"),
        ("هل يمكنني الحصول على خصم؟", "ar"),
        ("آیا می تخفیف بگیرم؟", "fa"),
        ("This is just a general inquiry", "en"),
        ("I love this dress!", "en"),
        ("کم کرو قیمت", "ur"),
        ("khaf al-sa3r", "ar"),
        ("کم کن قیمت", "fa")
    ]

    for message, lang in test_messages:
        result = skill.detect_bargain_intent(message, lang)
        print(f"Message: '{message}' (Lang: {lang})")
        print(f"  Has Intent: {result.has_intent}")
        print(f"  Confidence: {result.confidence:.2f}")
        print(f"  Keywords: {result.keywords_found}")
        print()

    print("✅ Bargain Detection Skill tests completed!")


if __name__ == "__main__":
    test_bargain_detection()