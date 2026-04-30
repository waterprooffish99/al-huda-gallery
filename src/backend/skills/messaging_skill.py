"""
Messaging Skill for sending text and images via WhatsApp and Instagram
"""
import os
import requests
import logging
from typing import Optional, Dict, Any
from urllib.parse import urlparse

logger = logging.getLogger(__name__)

class MessagingSkill:
    """
    Skill for sending messages via Meta's APIs (WhatsApp, Instagram, Facebook)
    """

    def __init__(self):
        self.whatsapp_access_token = os.getenv("WHATSAPP_ACCESS_TOKEN")
        self.instagram_access_token = os.getenv("INSTAGRAM_ACCESS_TOKEN")
        self.facebook_access_token = os.getenv("FACEBOOK_ACCESS_TOKEN")

        if not self.whatsapp_access_token:
            logger.warning("WHATSAPP_ACCESS_TOKEN not found in environment variables")
        if not self.instagram_access_token:
            logger.warning("INSTAGRAM_ACCESS_TOKEN not found in environment variables")
        if not self.facebook_access_token:
            logger.warning("FACEBOOK_ACCESS_TOKEN not found in environment variables")

    def send_text_message(self, platform: str, recipient_id: str, message: str, phone_number_id: Optional[str] = None) -> Dict[str, Any]:
        """
        Send a text message to the specified platform

        Args:
            platform: 'whatsapp', 'instagram', or 'facebook'
            recipient_id: ID of the recipient
            message: Text message to send
            phone_number_id: Required for WhatsApp (phone number ID from Meta Business account)

        Returns:
            Response from the API call
        """
        if platform.lower() == 'whatsapp':
            return self._send_whatsapp_text(recipient_id, message, phone_number_id)
        elif platform.lower() == 'instagram':
            return self._send_instagram_text(recipient_id, message)
        elif platform.lower() == 'facebook':
            return self._send_facebook_text(recipient_id, message)
        else:
            raise ValueError(f"Unsupported platform: {platform}")

    def send_image_message(self, platform: str, recipient_id: str, image_url: str, caption: Optional[str] = None, phone_number_id: Optional[str] = None) -> Dict[str, Any]:
        """
        Send an image message to the specified platform

        Args:
            platform: 'whatsapp', 'instagram', or 'facebook'
            recipient_id: ID of the recipient
            image_url: URL of the image to send (should be a Cloudinary URL or publicly accessible)
            caption: Optional caption for the image
            phone_number_id: Required for WhatsApp (phone number ID from Meta Business account)

        Returns:
            Response from the API call
        """
        if platform.lower() == 'whatsapp':
            return self._send_whatsapp_image(recipient_id, image_url, caption, phone_number_id)
        elif platform.lower() == 'instagram':
            return self._send_instagram_image(recipient_id, image_url, caption)
        elif platform.lower() == 'facebook':
            return self._send_facebook_image(recipient_id, image_url, caption)
        else:
            raise ValueError(f"Unsupported platform: {platform}")

    def _send_whatsapp_text(self, to: str, message: str, phone_number_id: Optional[str]) -> Dict[str, Any]:
        """Send text message via WhatsApp Business API"""
        if not phone_number_id:
            raise ValueError("phone_number_id is required for WhatsApp messages")

        if not self.whatsapp_access_token:
            raise ValueError("WHATSAPP_ACCESS_TOKEN is not configured")

        url = f"https://graph.facebook.com/v18.0/{phone_number_id}/messages"

        payload = {
            "messaging_product": "whatsapp",
            "to": to,
            "type": "text",
            "text": {
                "body": message
            }
        }

        headers = {
            "Authorization": f"Bearer {self.whatsapp_access_token}",
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(url, json=payload, headers=headers)
            response.raise_for_status()

            logger.info(f"WhatsApp text message sent successfully to {to}")
            return {
                "success": True,
                "message_id": response.json().get("messages", [{}])[0].get("id"),
                "response": response.json()
            }
        except requests.exceptions.RequestException as e:
            logger.error(f"Error sending WhatsApp text message: {str(e)}")
            if hasattr(e, 'response') and e.response is not None:
                logger.error(f"API response: {e.response.text}")
            return {
                "success": False,
                "error": str(e),
                "response": getattr(e, 'response', {}).text if hasattr(e, 'response') else None
            }

    def _send_whatsapp_image(self, to: str, image_url: str, caption: Optional[str] = None, phone_number_id: Optional[str] = None) -> Dict[str, Any]:
        """Send image message via WhatsApp Business API"""
        if not phone_number_id:
            raise ValueError("phone_number_id is required for WhatsApp messages")

        if not self.whatsapp_access_token:
            raise ValueError("WHATSAPP_ACCESS_TOKEN is not configured")

        url = f"https://graph.facebook.com/v18.0/{phone_number_id}/messages"

        payload = {
            "messaging_product": "whatsapp",
            "to": to,
            "type": "image",
            "image": {
                "link": image_url
            }
        }

        if caption:
            payload["image"]["caption"] = caption

        headers = {
            "Authorization": f"Bearer {self.whatsapp_access_token}",
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(url, json=payload, headers=headers)
            response.raise_for_status()

            logger.info(f"WhatsApp image message sent successfully to {to}")
            return {
                "success": True,
                "message_id": response.json().get("messages", [{}])[0].get("id"),
                "response": response.json()
            }
        except requests.exceptions.RequestException as e:
            logger.error(f"Error sending WhatsApp image message: {str(e)}")
            if hasattr(e, 'response') and e.response is not None:
                logger.error(f"API response: {e.response.text}")
            return {
                "success": False,
                "error": str(e),
                "response": getattr(e, 'response', {}).text if hasattr(e, 'response') else None
            }

    def _send_instagram_text(self, recipient_id: str, message: str) -> Dict[str, Any]:
        """Send text message via Instagram API"""
        if not self.instagram_access_token:
            raise ValueError("INSTAGRAM_ACCESS_TOKEN is not configured")

        # For Instagram, we need to use the page's access token and send as a message
        # This is a simplified implementation - actual Instagram messaging requires
        # setting up a Facebook Page and connecting it to Instagram
        logger.warning("Instagram messaging requires additional setup with Facebook Page integration")

        # Placeholder for Instagram implementation
        # Actual implementation would involve:
        # 1. Getting the page access token
        # 2. Using the Graph API to send messages
        # 3. Proper user consent and permissions

        return {
            "success": False,
            "error": "Instagram messaging not fully implemented yet. Requires Facebook Page integration.",
            "response": None
        }

    def _send_instagram_image(self, recipient_id: str, image_url: str, caption: Optional[str] = None) -> Dict[str, Any]:
        """Send image message via Instagram API"""
        if not self.instagram_access_token:
            raise ValueError("INSTAGRAM_ACCESS_TOKEN is not configured")

        logger.warning("Instagram messaging requires additional setup with Facebook Page integration")

        return {
            "success": False,
            "error": "Instagram messaging not fully implemented yet. Requires Facebook Page integration.",
            "response": None
        }

    def _send_facebook_text(self, recipient_id: str, message: str) -> Dict[str, Any]:
        """Send text message via Facebook Messenger API"""
        if not self.facebook_access_token:
            raise ValueError("FACEBOOK_ACCESS_TOKEN is not configured")

        url = "https://graph.facebook.com/v18.0/me/messages"

        payload = {
            "recipient": {
                "id": recipient_id
            },
            "message": {
                "text": message
            }
        }

        params = {
            "access_token": self.facebook_access_token
        }

        headers = {
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(url, json=payload, params=params, headers=headers)
            response.raise_for_status()

            logger.info(f"Facebook text message sent successfully to {recipient_id}")
            return {
                "success": True,
                "message_id": response.json().get("message_id"),
                "response": response.json()
            }
        except requests.exceptions.RequestException as e:
            logger.error(f"Error sending Facebook text message: {str(e)}")
            if hasattr(e, 'response') and e.response is not None:
                logger.error(f"API response: {e.response.text}")
            return {
                "success": False,
                "error": str(e),
                "response": getattr(e, 'response', {}).text if hasattr(e, 'response') else None
            }

    def _send_facebook_image(self, recipient_id: str, image_url: str, caption: Optional[str] = None) -> Dict[str, Any]:
        """Send image message via Facebook Messenger API"""
        if not self.facebook_access_token:
            raise ValueError("FACEBOOK_ACCESS_TOKEN is not configured")

        url = "https://graph.facebook.com/v18.0/me/messages"

        # First, we need to upload the image or use the URL if it's already hosted
        payload = {
            "recipient": {
                "id": recipient_id
            },
            "message": {
                "attachment": {
                    "type": "image",
                    "payload": {
                        "url": image_url,
                        "is_reusable": True
                    }
                }
            }
        }

        if caption:
            payload["message"]["text"] = caption  # Note: Facebook Messenger handles captions differently

        params = {
            "access_token": self.facebook_access_token
        }

        headers = {
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(url, json=payload, params=params, headers=headers)
            response.raise_for_status()

            logger.info(f"Facebook image message sent successfully to {recipient_id}")
            return {
                "success": True,
                "message_id": response.json().get("message_id"),
                "response": response.json()
            }
        except requests.exceptions.RequestException as e:
            logger.error(f"Error sending Facebook image message: {str(e)}")
            if hasattr(e, 'response') and e.response is not None:
                logger.error(f"API response: {e.response.text}")
            return {
                "success": False,
                "error": str(e),
                "response": getattr(e, 'response', {}).text if hasattr(e, 'response') else None
            }


# Singleton instance
messaging_skill = MessagingSkill()


def send_text_message(platform: str, recipient_id: str, message: str, phone_number_id: Optional[str] = None) -> Dict[str, Any]:
    """
    Convenience function to send text messages

    Args:
        platform: 'whatsapp', 'instagram', or 'facebook'
        recipient_id: ID of the recipient
        message: Text message to send
        phone_number_id: Required for WhatsApp (phone number ID from Meta Business account)

    Returns:
        Response from the API call
    """
    return messaging_skill.send_text_message(platform, recipient_id, message, phone_number_id)


def send_image_message(platform: str, recipient_id: str, image_url: str, caption: Optional[str] = None, phone_number_id: Optional[str] = None) -> Dict[str, Any]:
    """
    Convenience function to send image messages

    Args:
        platform: 'whatsapp', 'instagram', or 'facebook'
        recipient_id: ID of the recipient
        image_url: URL of the image to send (should be a Cloudinary URL or publicly accessible)
        caption: Optional caption for the image
        phone_number_id: Required for WhatsApp (phone number ID from Meta Business account)

    Returns:
        Response from the API call
    """
    return messaging_skill.send_image_message(platform, recipient_id, image_url, caption, phone_number_id)
