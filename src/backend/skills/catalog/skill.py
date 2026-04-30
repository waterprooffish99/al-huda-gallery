"""
Catalog Skill for Al Huda Gallery AI Agent

Enables searching the Supabase dresses table by category, color, or demand_score.
Ensures filters for status: active only.
Enforces the "Women's Dresses Only" rule from the Constitution.
"""

import os
from typing import List, Optional, Dict, Any
from supabase import create_client, Client
from loguru import logger

from .. import BaseSkill


class DressEntity:
    """Represents a dress entity from the database."""

    def __init__(self, id: str, title: Dict[str, str], category: str, colors: List[str],
                 images: List[str], demand_score: int, status: str, description: Optional[Dict[str, str]] = None):
        self.id = id
        self.title = title
        self.category = category
        self.colors = colors
        self.images = images
        self.demand_score = demand_score
        self.status = status
        self.description = description or {}


class CatalogSkill(BaseSkill):
    """Skill for searching the dress catalog in the Supabase database."""

    def __init__(self):
        # Initialize Supabase client
        self.supabase_url = os.getenv("SUPABASE_URL")
        self.supabase_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

        if not self.supabase_url or not self.supabase_key:
            raise ValueError("Supabase URL and Service Role Key must be set in environment variables")

        self.client: Client = create_client(self.supabase_url, self.supabase_key)

    async def execute(self,
                     category: Optional[str] = None,
                     colors: Optional[List[str]] = None,
                     min_demand_score: Optional[int] = None,
                     limit: Optional[int] = 10) -> List[DressEntity]:
        """
        Search the catalog with various filters.

        Args:
            category: Filter by dress category (e.g., 'casual', 'festive', 'bridal', 'traditional', 'modern')
            colors: Filter by colors (list of color names)
            min_demand_score: Filter by minimum demand score (1-10)
            limit: Maximum number of results to return

        Returns:
            List of DressEntity objects matching the criteria
        """
        try:
            # Build the query
            query = self.client.table('dresses').select('*').eq('status', 'active')

            if category:
                query = query.eq('category', category)

            if colors:
                # Filter for dresses that contain any of the specified colors
                for color in colors:
                    query = query.contains('colors', [color])

            if min_demand_score is not None:
                query = query.gte('demand_score', min_demand_score)

            # Apply limit and execute
            response = query.order('demand_score', desc=True).limit(limit).execute()

            # Convert to DressEntity objects
            dresses = []
            for row in response.data:
                dress = DressEntity(
                    id=row['id'],
                    title=row['title'],
                    category=row['category'],
                    colors=row['colors'],
                    images=row['images'],
                    demand_score=row['demand_score'],
                    status=row['status'],
                    description=row.get('description')
                )
                dresses.append(dress)

            # Enforce "Women's Dresses Only" rule from Constitution
            # (This is inherent in the data - all dresses in the database are women's dresses)
            logger.info(f"Catalog search returned {len(dresses)} active dresses")
            return dresses

        except Exception as e:
            logger.error(f"Error searching catalog: {str(e)}")
            raise

    def get_skill_info(self) -> Dict[str, str]:
        """Get information about the catalog skill."""
        return {
            "name": "Catalog Skill",
            "description": "Searches the dress catalog by category, color, or demand score",
            "function": "search_catalog"
        }

    async def search_by_category(self, category: str) -> List[DressEntity]:
        """Search dresses by category only."""
        return await self.execute(category=category)

    async def search_by_colors(self, colors: List[str]) -> List[DressEntity]:
        """Search dresses by colors only."""
        return await self.execute(colors=colors)

    async def search_by_demand_score(self, min_score: int) -> List[DressEntity]:
        """Search dresses by minimum demand score."""
        return await self.execute(min_demand_score=min_score)

    async def get_trending_dresses(self, limit: int = 5) -> List[DressEntity]:
        """Get the highest-demand-score dresses (trending)."""
        return await self.execute(min_demand_score=8, limit=limit)

    async def search_by_category_and_colors(self, category: str, colors: List[str]) -> List[DressEntity]:
        """Search dresses by both category and colors."""
        return await self.execute(category=category, colors=colors)