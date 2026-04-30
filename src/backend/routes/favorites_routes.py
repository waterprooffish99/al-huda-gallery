"""
Favorites API Routes

Provides REST endpoints for managing user favorites in the Al Huda Gallery application.
"""

from fastapi import APIRouter, HTTPException, Depends
from typing import Dict, Any, List
import logging
from datetime import datetime

from src.backend.services.favorites_service import get_favorites_service, FavoritesService

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create router
router = APIRouter(prefix="/favorites", tags=["favorites"])

@router.post("/add")
async def add_favorite(
    user_id: str,
    dress_id: str,
    metadata: Dict[str, Any] = None,
    service: FavoritesService = Depends(get_favorites_service)
):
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
        # Validate inputs
        if not user_id or not dress_id:
            raise HTTPException(status_code=400, detail="user_id and dress_id are required")

        # Add to favorites
        result = service.add_favorite(user_id=user_id, dress_id=dress_id, metadata=metadata)

        logger.info(f"Successfully added favorite: user_id={user_id}, dress_id={dress_id}")

        return {
            "success": True,
            "message": "Item added to favorites successfully",
            "data": result
        }

    except Exception as e:
        logger.error(f"Error adding favorite: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error adding favorite: {str(e)}")


@router.delete("/remove")
async def remove_favorite(
    user_id: str,
    dress_id: str,
    service: FavoritesService = Depends(get_favorites_service)
):
    """
    Remove a dress from user's favorites.

    Args:
        user_id: The user identifier
        dress_id: The dress identifier

    Returns:
        Boolean indicating success
    """
    try:
        # Validate inputs
        if not user_id or not dress_id:
            raise HTTPException(status_code=400, detail="user_id and dress_id are required")

        # Remove from favorites
        success = service.remove_favorite(user_id=user_id, dress_id=dress_id)

        if success:
            logger.info(f"Successfully removed favorite: user_id={user_id}, dress_id={dress_id}")
            return {
                "success": True,
                "message": "Item removed from favorites successfully"
            }
        else:
            logger.warning(f"Favorite not found: user_id={user_id}, dress_id={dress_id}")
            raise HTTPException(status_code=404, detail="Favorite not found")

    except Exception as e:
        logger.error(f"Error removing favorite: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error removing favorite: {str(e)}")


@router.get("/check")
async def check_favorite(
    user_id: str,
    dress_id: str,
    service: FavoritesService = Depends(get_favorites_service)
) -> Dict[str, Any]:
    """
    Check if a dress is in user's favorites.

    Args:
        user_id: The user identifier
        dress_id: The dress identifier

    Returns:
        Boolean indicating if the dress is favorited
    """
    try:
        # Validate inputs
        if not user_id or not dress_id:
            raise HTTPException(status_code=400, detail="user_id and dress_id are required")

        # Check favorite status
        is_favorite = service.is_favorite(user_id=user_id, dress_id=dress_id)

        return {
            "success": True,
            "is_favorite": is_favorite
        }

    except Exception as e:
        logger.error(f"Error checking favorite: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error checking favorite: {str(e)}")


@router.get("/user/{user_id}")
async def get_user_favorites(
    user_id: str,
    limit: int = 50,
    offset: int = 0,
    service: FavoritesService = Depends(get_favorites_service)
) -> Dict[str, Any]:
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
        # Validate inputs
        if not user_id:
            raise HTTPException(status_code=400, detail="user_id is required")

        # Get user favorites
        favorites = service.get_user_favorites(user_id=user_id, limit=limit, offset=offset)

        return {
            "success": True,
            "count": len(favorites),
            "data": favorites
        }

    except Exception as e:
        logger.error(f"Error getting user favorites: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error getting user favorites: {str(e)}")


@router.get("/count/{dress_id}")
async def get_favorite_count(
    dress_id: str,
    service: FavoritesService = Depends(get_favorites_service)
) -> Dict[str, Any]:
    """
    Get the number of times a dress has been favorited.

    Args:
        dress_id: The dress identifier

    Returns:
        Count of favorites for the dress
    """
    try:
        # Validate input
        if not dress_id:
            raise HTTPException(status_code=400, detail="dress_id is required")

        # Get favorite count
        count = service.get_favorite_count(dress_id=dress_id)

        return {
            "success": True,
            "count": count
        }

    except Exception as e:
        logger.error(f"Error getting favorite count: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error getting favorite count: {str(e)}")