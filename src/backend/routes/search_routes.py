"""
Search API Routes

Provides REST endpoints for the intelligent search functionality in the Al Huda Gallery application.
"""

from fastapi import APIRouter, HTTPException, Depends, Query
from typing import List, Dict, Any
import logging

from src.backend.services.search_service import get_search_service, SearchService
from src.backend.models.dress import get_dresses  # Assuming we have a way to get dresses

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create router
router = APIRouter(prefix="/search", tags=["search"])

@router.get("")
async def search_dresses(
    query: str = Query(..., title="Search Query", description="Natural language search query"),
    limit: int = Query(20, ge=1, le=100, title="Result Limit", description="Maximum number of results to return"),
    service: SearchService = Depends(get_search_service)
) -> Dict[str, Any]:
    """
    Search for dresses based on a natural language query.

    This endpoint performs semantic search that understands categories, colors,
    and other attributes in multiple languages (EN, UR, AR, FA).

    Args:
        query: Natural language search query (e.g., "Red Wedding Dress", "سادہ لباس", etc.)
        limit: Maximum number of results to return (1-100)

    Returns:
        Dictionary containing search results and metadata
    """
    try:
        logger.info(f"Processing search query: '{query}' with limit {limit}")

        # Get all dresses from the database
        # Note: This is a placeholder - we'll need to implement the actual dress retrieval
        # For now, we'll use a mock implementation that would connect to the actual data source

        # Mock dress data retrieval - this would normally come from the database
        try:
            # Attempt to get dresses from the database
            from src.backend.controllers.dress_controller import get_all_dresses
            dresses = get_all_dresses()
        except ImportError:
            # Fallback to sample data if controller not available
            logger.warning("Dress controller not available, using sample data")
            dresses = [
                {
                    "id": "1",
                    "title": {"en": "Traditional Bridal Dress", "ur": "روایتی دلہن کا لباس", "ar": "فستان عروس تقليدي", "fa": "لباس عروس سنتی"},
                    "category": "bridal",
                    "colors": ["white", "gold"],
                    "images": ["/images/dress1.jpg"],
                    "demand_score": 9,
                    "description": {"en": "Beautiful traditional bridal dress with mirror work", "ur": "آئنہ کام کے ساتھ خوبصورت روایتی دلہن کا لباس", "ar": "فستان عروس تقليدي جميل مع عمل المرآة", "fa": "لباس عروس سنتی زیبا با کار آینه"}
                },
                {
                    "id": "2",
                    "title": {"en": "Festive Red Dress", "ur": "تہوار کا لال لباس", "ar": "فستان احمر احتفالي", "fa": "لباس قرمز جشن"},
                    "category": "festive",
                    "colors": ["burgundy", "gold"],
                    "images": ["/images/dress2.jpg"],
                    "demand_score": 8,
                    "description": {"en": "Vibrant festive dress with traditional embroidery", "ur": "روایتی کڑھائی کے ساتھ متحرک تہوار کا لباس", "ar": "فستان احتفالي نابض مع تطريز تقليدي", "fa": "لباس جشنی متنوع با دوخت سنتی"}
                },
                {
                    "id": "3",
                    "title": {"en": "Casual Green Dress", "ur": "روزمرہ کا سبز لباس", "ar": "فستان اخضر يومي", "fa": "لباس سبز روزمره"},
                    "category": "casual",
                    "colors": ["emerald", "white"],
                    "images": ["/images/dress3.jpg"],
                    "demand_score": 6,
                    "description": {"en": "Comfortable casual dress for everyday wear", "ur": "روزمرہ پہننے کے لیے آرام دہ لباس", "ar": "فستان مريح ليوميات", "fa": "لباس مريح روزمره"}
                },
                {
                    "id": "4",
                    "title": {"en": "Mirror Work Traditional Dress", "ur": "آئنہ کام کا روایتی لباس", "ar": "فستان تقليدي بعمل المرآة", "fa": "لباس سنتی با کار آینه"},
                    "category": "traditional",
                    "colors": ["amber", "emerald"],
                    "images": ["/images/dress4.jpg"],
                    "demand_score": 10,
                    "description": {"en": "Traditional dress with beautiful mirror work", "ur": "خوبصورت آئنہ کام کے ساتھ روایتی لباس", "ar": "فستان تقليدي مع عمل المرآة الجميل", "fa": "لباس سنتی با کار آینه زیبا"}
                }
            ]

        # Perform the search using the search service
        results = service.search(dresses, query, limit)

        logger.info(f"Search completed successfully, returning {len(results)} results")

        return {
            "success": True,
            "query": query,
            "results_count": len(results),
            "limit": limit,
            "results": results
        }

    except Exception as e:
        logger.error(f"Error performing search: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error performing search: {str(e)}")


@router.get("/suggest")
async def get_search_suggestions(
    query: str = Query(..., title="Partial Query", description="Partial search query for suggestions"),
    limit: int = Query(5, ge=1, le=10, title="Suggestions Limit", description="Maximum number of suggestions to return"),
    service: SearchService = Depends(get_search_service)
) -> Dict[str, Any]:
    """
    Get search suggestions based on partial query input.

    Args:
        query: Partial search query for suggestions
        limit: Maximum number of suggestions to return (1-10)

    Returns:
        Dictionary containing search suggestions
    """
    try:
        logger.info(f"Getting search suggestions for query: '{query}'")

        # In a real implementation, this would return popular searches or category suggestions
        # For now, we'll return some common search patterns based on the query
        suggestions = []

        if "red" in query.lower() or "لال" in query or "احمر" in query or "قرمز" in query:
            suggestions.extend(["Red Wedding Dress", "Red Bridal Lehenga", "Red Festive Wear"])
        elif "mirror" in query.lower() or "آئنہ" in query or "مرآة" in query or "آينه" in query:
            suggestions.extend(["Mirror Work Dress", "Traditional Mirror Dress", "Sheesha Kaam"])
        elif "wedding" in query.lower() or "شادی" in query or "زفاف" in query or "ازدواج" in query:
            suggestions.extend(["Wedding Bridal Dress", "Wedding Attire", "Bridal Collection"])
        elif "casual" in query.lower() or "روزمرہ" in query or "يومي" in query or "روزمزه" in query:
            suggestions.extend(["Casual Daily Wear", "Simple Casual Dress", "Everyday Comfort"])

        # Limit the suggestions
        suggestions = suggestions[:limit]

        return {
            "success": True,
            "query": query,
            "suggestions": suggestions
        }

    except Exception as e:
        logger.error(f"Error getting search suggestions: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error getting search suggestions: {str(e)}")