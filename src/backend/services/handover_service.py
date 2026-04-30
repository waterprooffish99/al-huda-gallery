"""
Handover Service for Al Huda Gallery

Generates JSON Handover Packets for escalation to the owner when bargain intent is detected.
"""

import uuid
from datetime import datetime
from typing import Dict, List, Optional
import logging

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class HandoverService:
    """Service to generate handover packets for escalation."""

    def __init__(self):
        logger.info("Handover Service initialized")

    def generate_handover_packet(
        self,
        customer_name: str,
        customer_phone: str,
        customer_language: str,
        original_message: str,
        detected_keywords: List[str],
        bargain_confidence: float,
        dress_image_url: str,
        dress_title: str,
        order_id: Optional[str] = None,
        dress_id: Optional[str] = None
    ) -> Dict:
        """
        Generate a JSON Handover Packet for escalation to the owner.

        Args:
            customer_name: Name of the customer
            customer_phone: Customer's phone number (for WhatsApp)
            customer_language: Customer's preferred language
            original_message: The original message that triggered escalation
            detected_keywords: List of keywords that indicated bargain intent
            bargain_confidence: Confidence level of bargain detection (0-1)
            dress_image_url: 3:4 Cloudinary URL of the dress in question
            dress_title: Title of the dress in customer's language
            order_id: Optional order ID if this is related to an existing order
            dress_id: Optional dress ID for reference

        Returns:
            Dictionary representing the handover packet in JSON format
        """
        try:
            packet_id = str(uuid.uuid4())

            # Determine priority based on confidence level
            priority_level = self._determine_priority(bargain_confidence)

            # Create the handover packet structure
            handover_packet = {
                "packet_id": packet_id,
                "order_id": order_id,
                "customer": {
                    "name": customer_name,
                    "phone": customer_phone,
                    "language": customer_language,
                    "preferred_contact": "whatsapp"
                },
                "order_summary": {
                    "items_count": 1,  # Default to 1, could be updated if multiple items
                    "total_value": "TBD",  # To be filled in later if order exists
                    "currency": "PKR"
                },
                "items": [
                    {
                        "dress_id": dress_id,
                        "title": dress_title,
                        "image_url": dress_image_url,  # 3:4 Cloudinary thumbnail
                        "quantity": 1,  # Default to 1, could be updated
                        "unit_price": "TBD"  # To be filled in later if order exists
                    }
                ],
                "request_context": {
                    "original_message": original_message,
                    "detected_keywords": detected_keywords,
                    "bargain_confidence": bargain_confidence,
                    "timestamp": datetime.utcnow().isoformat()
                },
                "actions": {
                    "confirm_order": f"/admin/orders/{order_id}/confirm" if order_id else "/admin/orders/confirm/new",
                    "negotiate_price": f"/admin/orders/{order_id}/negotiate" if order_id else "/admin/orders/negotiate/new",
                    "cancel_order": f"/admin/orders/{order_id}/cancel" if order_id else "/admin/orders/cancel/new",
                    "view_dashboard": "/admin/dashboard/orders"
                },
                "metadata": {
                    "triggered_by": "bargain_detection",
                    "priority_level": priority_level,
                    "escalation_reason": "bargain_request",
                    "source": "customer_inquiry"
                }
            }

            logger.info(f"Generated handover packet: {packet_id} for customer {customer_name}")

            return handover_packet

        except Exception as e:
            logger.error(f"Error generating handover packet: {str(e)}")
            raise

    def _determine_priority(self, confidence: float) -> str:
        """
        Determine priority level based on bargain detection confidence.

        Args:
            confidence: Confidence level of bargain detection (0-1)

        Returns:
            Priority level string (high, medium, low)
        """
        if confidence >= 0.9:
            return "high"
        elif confidence >= 0.7:
            return "medium"
        else:
            return "low"

    def validate_handover_packet(self, packet: Dict) -> bool:
        """
        Validate the structure of a handover packet.

        Args:
            packet: The handover packet to validate

        Returns:
            Boolean indicating if packet is valid
        """
        required_fields = [
            "packet_id",
            "customer",
            "request_context",
            "items",
            "metadata"
        ]

        for field in required_fields:
            if field not in packet:
                logger.error(f"Missing required field in handover packet: {field}")
                return False

        # Validate customer object
        customer_required = ["name", "phone", "language"]
        for field in customer_required:
            if field not in packet["customer"]:
                logger.error(f"Missing required customer field: {field}")
                return False

        # Validate request_context object
        context_required = ["original_message", "detected_keywords", "bargain_confidence", "timestamp"]
        for field in context_required:
            if field not in packet["request_context"]:
                logger.error(f"Missing required context field: {field}")
                return False

        # Validate items array
        if not isinstance(packet["items"], list) or len(packet["items"]) == 0:
            logger.error("Items must be a non-empty list")
            return False

        # Validate first item
        item_required = ["image_url", "title"]
        for field in item_required:
            if field not in packet["items"][0]:
                logger.error(f"Missing required item field: {field}")
                return False

        logger.info("Handover packet validation passed")
        return True


# Global instance of the service
handover_service = HandoverService()


def get_handover_service() -> HandoverService:
    """Get the global handover service instance."""
    return handover_service


# Test function for the service
def test_handover_service():
    """Test the handover service with sample data."""
    print("🧪 Testing Handover Service...")

    service = get_handover_service()

    # Test with sample data
    packet = service.generate_handover_packet(
        customer_name="John Doe",
        customer_phone="+923001234567",
        customer_language="en",
        original_message="Hello, can I get a discount?",
        detected_keywords=["discount"],
        bargain_confidence=0.85,
        dress_image_url="https://res.cloudinary.com/demo/image/upload/w_300,h_400,c_fill/dress_123.jpg",
        dress_title="Traditional Bridal Dress",
        order_id="ord_abc123",
        dress_id="dress_def456"
    )

    print(f"Generated packet ID: {packet['packet_id']}")
    print(f"Customer: {packet['customer']['name']}")
    print(f"Original message: {packet['request_context']['original_message']}")
    print(f"Dress image URL: {packet['items'][0]['image_url']}")
    print(f"Priority: {packet['metadata']['priority_level']}")

    # Validate the packet
    is_valid = service.validate_handover_packet(packet)
    print(f"Packet validation: {'✅ PASSED' if is_valid else '❌ FAILED'}")

    print("✅ Handover Service test completed!")


if __name__ == "__main__":
    test_handover_service()