"""
Favorites Service Module

Handles user favorite operations for the Al Huda Gallery application.
Manages adding, removing, and checking favorite status for dresses.
"""

import os
import json
import time
from typing import Dict, List, Optional, Any
from datetime import datetime
import logging
from supabase import create_client, Client
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class FavoritesService:
    """Service class for managing user favorites."""

    def __init__(self):
        """Initialize the favorites service with Supabase client."""
        supabase_url = os.getenv("SUPABASE_URL")
        supabase_key = os.getenv("SUPABASE_KEY")

        if not supabase_url or not supabase_key:
            # For development/testing without Supabase, use mock functionality
            logger.warning("Supabase URL and/or key not configured. Running in mock mode.")
            self.supabase = None
            self.mock_favorites = {}  # In-memory mock storage for development
        else:
            try:
                self.supabase: Client = create_client(supabase_url, supabase_key)
                logger.info("Favorites service initialized successfully")
            except Exception as e:
                logger.error(f"Failed to initialize Supabase client: {str(e)}")
                # Fall back to mock mode if Supabase fails
                self.supabase = None
                self.mock_favorites = {}

    def _is_mock_mode(self) -> bool:
        """Check if the service is running in mock mode."""
        return self.supabase is None

    def add_favorite(self, user_id: str, dress_id: str, metadata: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """
        Add a dress to user's favorites.

        Args:
            user_id: The user identifier
            dress_id: The dress identifier
            metadata: Optional metadata about the favorite action

        Returns:
            Dictionary containing the favorite record
        """
        try:
            if self._is_mock_mode():
                # Mock implementation for development
                import time
                favorite_id = f"fav_{user_id}_{dress_id}_{int(time.time())}"
                timestamp = datetime.now().isoformat()

                # Create mock favorite record
                favorite_record = {
                    "id": favorite_id,
                    "user_id": user_id,
                    "dress_id": dress_id,
                    "created_at": timestamp,
                    "metadata": metadata
                }

                # Store in mock storage
                if user_id not in self.mock_favorites:
                    self.mock_favorites[user_id] = {}
                self.mock_favorites[user_id][dress_id] = favorite_record

                logger.info(f"Added favorite (mock mode): {favorite_id}")
                return favorite_record
            else:
                # Prepare the data to insert
                favorite_data = {
                    "user_id": user_id,
                    "dress_id": dress_id,
                }

                if metadata:
                    favorite_data["metadata"] = json.dumps(metadata)

                # Insert the favorite record
                response = self.supabase.table("user_favorites").insert(favorite_data).execute()

                logger.info(f"Added favorite: user_id={user_id}, dress_id={dress_id}")
                return response.data[0] if response.data else {}

        except Exception as e:
            logger.error(f"Error adding favorite: {str(e)}")
            raise

    def remove_favorite(self, user_id: str, dress_id: str) -> bool:
        """
        Remove a dress from user's favorites.

        Args:
            user_id: The user identifier
            dress_id: The dress identifier

        Returns:
            Boolean indicating success
        """
        try:
            if self._is_mock_mode():
                # Mock implementation for development
                if user_id in self.mock_favorites and dress_id in self.mock_favorites[user_id]:
                    del self.mock_favorites[user_id][dress_id]
                    logger.info(f"Removed favorite (mock mode): user_id={user_id}, dress_id={dress_id}")
                    return True
                return False
            else:
                # Delete the favorite record
                response = self.supabase.table("user_favorites").delete().match({
                    "user_id": user_id,
                    "dress_id": dress_id
                }).execute()

                deleted_count = len(response.data) if response.data else 0
                logger.info(f"Removed favorite: user_id={user_id}, dress_id={dress_id}, deleted_count={deleted_count}")
                return deleted_count > 0

        except Exception as e:
            logger.error(f"Error removing favorite: {str(e)}")
            raise

    def is_favorite(self, user_id: str, dress_id: str) -> bool:
        """
        Check if a dress is in user's favorites.

        Args:
            user_id: The user identifier
            dress_id: The dress identifier

        Returns:
            Boolean indicating if the dress is favorited
        """
        try:
            if self._is_mock_mode():
                # Mock implementation for development
                is_fav = (
                    user_id in self.mock_favorites and
                    dress_id in self.mock_favorites[user_id]
                )
                logger.debug(f"Checked favorite status (mock mode): user_id={user_id}, dress_id={dress_id}, is_favorite={is_fav}")
                return is_fav
            else:
                response = self.supabase.table("user_favorites").select("*").match({
                    "user_id": user_id,
                    "dress_id": dress_id
                }).execute()

                is_fav = len(response.data) > 0
                logger.debug(f"Checked favorite status: user_id={user_id}, dress_id={dress_id}, is_favorite={is_fav}")
                return is_fav

        except Exception as e:
            logger.error(f"Error checking favorite status: {str(e)}")
            return False

    def get_user_favorites(self, user_id: str, limit: int = 50, offset: int = 0) -> List[Dict[str, Any]]:
        """
        Get all favorites for a user.

        Args:
            user_id: The user identifier
            limit: Number of records to return
            offset: Offset for pagination

        Returns:
            List of favorite records with associated dress information
        """
        try:
            if self._is_mock_mode():
                # Mock implementation for development
                if user_id in self.mock_favorites:
                    # Get all favorites for this user
                    user_favs = list(self.mock_favorites[user_id].values())

                    # Apply pagination
                    paginated_favs = user_favs[offset:offset + limit]

                    logger.info(f"Retrieved {len(paginated_favs)} favorites (mock mode) for user {user_id}")
                    return paginated_favs
                else:
                    return []
            else:
                # Get the favorite records
                # First try to get favorites with basic selection to avoid potential join issues
                favorites_response = self.supabase.table("user_favorites").select("*").match({
                    "user_id": user_id
                }).order("created_at", desc=True).range(offset, offset + limit - 1).execute()

                logger.info(f"Retrieved {len(favorites_response.data)} favorites for user {user_id}")
                return favorites_response.data

        except Exception as e:
            logger.error(f"Error getting user favorites: {str(e)}")
            return []

    def get_favorite_count(self, dress_id: str) -> int:
        """
        Get the number of times a dress has been favorited.

        Args:
            dress_id: The dress identifier

        Returns:
            Count of favorites for the dress
        """
        try:
            if self._is_mock_mode():
                # Mock implementation for development
                count = 0
                for user_favs in self.mock_favorites.values():
                    if dress_id in user_favs:
                        count += 1
                logger.debug(f"Favorite count for dress {dress_id} (mock mode): {count}")
                return count
            else:
                response = self.supabase.table("user_favorites").select("count", count="exact").match({
                    "dress_id": dress_id
                }).execute()

                count = response.count if hasattr(response, 'count') else 0
                logger.debug(f"Favorite count for dress {dress_id}: {count}")
                return count

        except Exception as e:
            logger.error(f"Error getting favorite count: {str(e)}")
            return 0

# Global instance of the service
favorites_service = FavoritesService()

def get_favorites_service() -> FavoritesService:
    """Get the global favorites service instance."""
    return favorites_service