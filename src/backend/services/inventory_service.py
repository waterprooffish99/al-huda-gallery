"""
Inventory Service Module

Provides intelligent inventory management and recommendation capabilities for the Al Huda Gallery application.
Handles availability checks and suggests similar items when primary items are out of stock.
"""

import os
import json
from typing import Dict, List, Optional, Any
from datetime import datetime
import logging
from supabase import create_client, Client
from dotenv import load_dotenv

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

class InventoryService:
    """Service class for managing inventory and recommendations."""

    def __init__(self):
        """Initialize the inventory service with Supabase client."""
        supabase_url = os.getenv("SUPABASE_URL")
        supabase_key = os.getenv("SUPABASE_KEY")

        if not supabase_url or not supabase_key:
            logger.warning("Supabase URL and/or key not configured. Running in mock mode.")
            self.mock_mode = True
            return

        try:
            self.supabase: Client = create_client(supabase_url, supabase_key)
            self.mock_mode = False
            logger.info("Inventory service initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize Supabase client: {str(e)}")
            logger.warning("Falling back to mock mode.")
            self.mock_mode = True

    def check_availability(self, dress_id: str) -> Dict[str, Any]:
        """
        Check the availability status of a specific dress.

        Args:
            dress_id: The dress identifier

        Returns:
            Dictionary containing availability information
        """
        if self.mock_mode:
            # In mock mode, assume all dresses are available
            return {
                "available": True,
                "quantity": 10,
                "inventory_status": "in_stock",
                "status": "active",
                "reason": "available"
            }

        try:
            response = self.supabase.table("dresses").select("quantity, inventory_status, status").eq("id", dress_id).execute()

            if not response.data:
                return {
                    "available": False,
                    "reason": "Dress not found",
                    "quantity": 0,
                    "inventory_status": "unknown"
                }

            dress = response.data[0]
            quantity = dress.get('quantity', 0)
            inventory_status = dress.get('inventory_status', 'active')
            status = dress.get('status', 'active')

            is_available = (
                status == 'active' and
                inventory_status != 'out_of_stock' and
                quantity > 0
            )

            return {
                "available": is_available,
                "quantity": quantity,
                "inventory_status": inventory_status,
                "status": status,
                "reason": "out of stock" if quantity <= 0 or inventory_status == 'out_of_stock' else "available"
            }

        except Exception as e:
            logger.error(f"Error checking availability: {str(e)}")
            return {
                "available": False,
                "reason": f"Error checking availability: {str(e)}",
                "quantity": 0,
                "inventory_status": "error"
            }

    def get_dress_details(self, dress_id: str) -> Optional[Dict[str, Any]]:
        """
        Get detailed information about a specific dress.

        Args:
            dress_id: The dress identifier

        Returns:
            Dictionary containing dress details or None if not found
        """
        if self.mock_mode:
            # In mock mode, return a default dress with availability info
            return {
                "id": dress_id,
                "quantity": 10,
                "inventory_status": "in_stock",
                "status": "active",
                "demand_score": 8
            }

        try:
            response = self.supabase.table("dresses").select("*").eq("id", dress_id).execute()

            if response.data:
                return response.data[0]

            return None

        except Exception as e:
            logger.error(f"Error getting dress details: {str(e)}")
            return None

    def find_similar_items(self, dress_id: str, limit: int = 3) -> List[Dict[str, Any]]:
        """
        Find similar items based on category and colors when the primary item is out of stock.

        Args:
            dress_id: The dress identifier to find similarities for
            limit: Maximum number of similar items to return

        Returns:
            List of similar dress records
        """
        if self.mock_mode:
            # In mock mode, return some default similar items
            mock_similar_items = []
            for i in range(min(limit, 3)):
                mock_similar_items.append({
                    "id": f"similar_{dress_id}_{i}",
                    "quantity": 5,
                    "inventory_status": "in_stock",
                    "status": "active",
                    "demand_score": 7,
                    "similarity_score": 0.8
                })
            return mock_similar_items

        try:
            # Get the target dress details
            target_dress = self.get_dress_details(dress_id)
            if not target_dress:
                logger.warning(f"Target dress {dress_id} not found for similarity search")
                return []

            target_category = target_dress.get('category')
            target_colors = target_dress.get('colors', [])

            # Query for similar items based on category and colors
            query = self.supabase.table("dresses").select("*").neq("id", dress_id).eq("status", "active")

            # Filter for high-demand items (> 8)
            query = query.gte("demand_score", 8)

            # Filter for available inventory
            query = query.gt("quantity", 0).neq("inventory_status", "out_of_stock")

            # Order by demand score descending
            query = query.order("demand_score", desc=True)

            response = query.execute()

            # Calculate similarity scores and return top matches
            similar_items = []
            for dress in response.data:
                similarity_score = self._calculate_similarity(
                    target_category,
                    target_colors,
                    dress.get('category'),
                    dress.get('colors', [])
                )

                if similarity_score > 0:  # Only include if there's some similarity
                    dress['similarity_score'] = similarity_score
                    similar_items.append(dress)

            # Sort by similarity score and demand score, then return top 'limit' items
            similar_items.sort(key=lambda x: (-x['similarity_score'], -x['demand_score']))

            return similar_items[:limit]

        except Exception as e:
            logger.error(f"Error finding similar items: {str(e)}")
            return []

    def _calculate_similarity(self, cat1: str, colors1: List[str], cat2: str, colors2: List[str]) -> float:
        """
        Calculate similarity score between two dresses based on category and colors.

        Args:
            cat1: Category of first dress
            colors1: Colors of first dress
            cat2: Category of second dress
            colors2: Colors of second dress

        Returns:
            Similarity score between 0 and 1
        """
        score = 0.0

        # Category match gives significant boost
        if cat1 and cat2 and cat1 == cat2:
            score += 0.6  # 60% weight for category match

        # Color matches add to the score
        if colors1 and colors2:
            common_colors = set(colors1) & set(colors2)
            if common_colors:
                color_match_ratio = len(common_colors) / max(len(colors1), len(colors2))
                score += 0.4 * color_match_ratio  # Up to 40% weight for color matches

        return min(score, 1.0)  # Cap at 1.0

    def get_trending_items(self, limit: int = 3) -> List[Dict[str, Any]]:
        """
        Get trending items with high demand scores.

        Args:
            limit: Maximum number of trending items to return

        Returns:
            List of trending dress records
        """
        if self.mock_mode:
            # In mock mode, return some default trending items
            mock_trending_items = []
            for i in range(min(limit, 3)):
                mock_trending_items.append({
                    "id": f"trending_item_{i}",
                    "quantity": 10,
                    "inventory_status": "in_stock",
                    "status": "active",
                    "demand_score": 9
                })
            return mock_trending_items

        try:
            response = self.supabase.table("dresses").select("*").eq("status", "active").gt("quantity", 0).neq("inventory_status", "out_of_stock").gte("demand_score", 8).order("demand_score", desc=True).limit(limit).execute()

            return response.data

        except Exception as e:
            logger.error(f"Error getting trending items: {str(e)}")
            return []


# Global instance of the service - defer initialization to avoid startup failures
def _initialize_inventory_service():
    try:
        return InventoryService()
    except ValueError:
        # Handle the case where Supabase credentials are not provided
        logger.warning("Supabase URL and/or key not configured. Running in mock mode.")
        # Create an instance manually with mock_mode enabled
        service = InventoryService.__new__(InventoryService)
        service.mock_mode = True
        service.supabase = None
        return service

inventory_service = _initialize_inventory_service()

def get_inventory_service() -> InventoryService:
    """Get the global inventory service instance."""
    return inventory_service