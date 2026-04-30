"""
Dress Model

Data model and access layer for dress entities in the Al Huda Gallery application.
"""

from typing import List, Dict, Any
from src.backend.services.favorites_service import get_favorites_service

def get_dresses() -> List[Dict[str, Any]]:
    """
    Retrieve all dresses from the data source.

    This is a placeholder implementation that returns static dress data.
    In a real implementation, this would connect to a database or API.

    Returns:
        List of dress dictionaries with id, title, category, colors, images, etc.
    """
    # Static dress data for demonstration
    dresses = [
        {
            "id": "dress-001",
            "title": {
                "en": "Traditional Bridal Dress",
                "ur": "روایتی دلہن کا لباس",
                "ar": "فستان عروس تقليدي",
                "fa": "لباس عروس سنتی"
            },
            "category": "bridal",
            "colors": ["white", "gold", "silver"],
            "images": ["/images/dresses/dress-001.jpg"],
            "demand_score": 9,
            "trending": True,
            "description": {
                "en": "Beautiful traditional bridal dress with mirror work",
                "ur": "آئنہ کام کے ساتھ خوبصورت روایتی دلہن کا لباس",
                "ar": "فستان عروس تقليدي جميل مع عمل المرآة",
                "fa": "لباس عروس سنتی زیبا با کار آینه"
            }
        },
        {
            "id": "dress-002",
            "title": {
                "en": "Festive Red Dress",
                "ur": "تہوار کا لال لباس",
                "ar": "فستان احمر احتفالي",
                "fa": "لباس قرمز جشن"
            },
            "category": "festive",
            "colors": ["burgundy", "gold"],
            "images": ["/images/dresses/dress-002.jpg"],
            "demand_score": 8,
            "trending": True,
            "description": {
                "en": "Vibrant festive dress with traditional embroidery",
                "ur": "روایتی کڑھائی کے ساتھ متحرک تہوار کا لباس",
                "ar": "فستان احتفالي نابض مع تطريز تقليدي",
                "fa": "لباس جشنی متنوع با دوخت سنتی"
            }
        },
        {
            "id": "dress-003",
            "title": {
                "en": "Casual Green Dress",
                "ur": "روزمرہ کا سبز لباس",
                "ar": "فستان اخضر يومي",
                "fa": "لباس سبز روزمره"
            },
            "category": "casual",
            "colors": ["emerald", "white"],
            "images": ["/images/dresses/dress-003.jpg"],
            "demand_score": 6,
            "trending": False,
            "description": {
                "en": "Comfortable casual dress for everyday wear",
                "ur": "روزمرہ پہننے کے لیے آرام دہ لباس",
                "ar": "فستان مريح ليوميات",
                "fa": "لباس مريح روزمره"
            }
        },
        {
            "id": "dress-004",
            "title": {
                "en": "Mirror Work Traditional Dress",
                "ur": "آئنہ کام کا روایتی لباس",
                "ar": "فستان تقليدي بعمل المرآة",
                "fa": "لباس سنتی با کار آینه"
            },
            "category": "traditional",
            "colors": ["amber", "emerald"],
            "images": ["/images/dresses/dress-004.jpg"],
            "demand_score": 10,
            "trending": True,
            "description": {
                "en": "Traditional dress with beautiful mirror work",
                "ur": "خوبصورت آئنہ کام کے ساتھ روایتی لباس",
                "ar": "فستان تقليدي مع عمل المرآة الجميل",
                "fa": "لباس سنتی با کار آینه زیبا"
            }
        },
        {
            "id": "dress-005",
            "title": {
                "en": "Modern Fusion Dress",
                "ur": "جدید فیوژن لباس",
                "ar": "فستان حديث مدمج",
                "fa": "لباس فیوژن مدرن"
            },
            "category": "modern",
            "colors": ["navy", "white"],
            "images": ["/images/dresses/dress-005.jpg"],
            "demand_score": 7,
            "trending": False,
            "description": {
                "en": "Contemporary fusion dress blending traditional and modern styles",
                "ur": "روایتی اور جدید انداز کو ملانے والا معاصر فیوژن لباس",
                "ar": "فستان معاصر مدمج يجمع بين الانماط التقليدية والحديثة",
                "fa": "لباس فیوژن معاصر که سبک‌های سنتی و مدرن را ادغام می‌کند"
            }
        }
    ]

    return dresses


def get_dress_by_id(dress_id: str) -> Dict[str, Any]:
    """
    Retrieve a specific dress by its ID.

    Args:
        dress_id: The unique identifier for the dress

    Returns:
        Dictionary containing dress data, or None if not found
    """
    dresses = get_dresses()
    for dress in dresses:
        if dress["id"] == dress_id:
            return dress

    # If dress not found, return a default dress
    return {
        "id": "default",
        "title": {
            "en": "Default Dress",
            "ur": "ڈیفالٹ لباس",
            "ar": "فستان افتراضي",
            "fa": "لباس پیش فرض"
        },
        "category": "traditional",
        "colors": ["white"],
        "images": ["/images/dresses/default.jpg"],
        "demand_score": 5,
        "trending": False,
        "description": {
            "en": "Default dress for when requested dress is not found",
            "ur": "جب درخواست کردہ لباس نہ ملے تو ڈیفالٹ لباس",
            "ar": "فستان افتراضي عندما لا يتم العثور على الفستان المطلوب",
            "fa": "لباس پیش فرض برای زمانی که لباس درخواستی یافت نشد"
        }
    }


def get_dresses_by_category(category: str) -> List[Dict[str, Any]]:
    """
    Retrieve dresses filtered by category.

    Args:
        category: The category to filter by (e.g., 'bridal', 'festive', 'casual')

    Returns:
        List of dresses matching the specified category
    """
    dresses = get_dresses()
    return [dress for dress in dresses if dress["category"] == category]


def get_dresses_by_colors(colors: List[str]) -> List[Dict[str, Any]]:
    """
    Retrieve dresses filtered by colors.

    Args:
        colors: List of colors to filter by (e.g., ['white', 'gold'])

    Returns:
        List of dresses that include any of the specified colors
    """
    dresses = get_dresses()
    return [dress for dress in dresses if any(color in dress["colors"] for color in colors)]


def get_trending_dresses(limit: int = 5) -> List[Dict[str, Any]]:
    """
    Retrieve trending dresses.

    Args:
        limit: Maximum number of trending dresses to return

    Returns:
        List of trending dresses, sorted by demand score
    """
    dresses = get_dresses()
    trending_dresses = [dress for dress in dresses if dress.get("trending", False)]
    # Sort by demand score in descending order
    trending_dresses.sort(key=lambda x: x.get("demand_score", 0), reverse=True)
    return trending_dresses[:limit]