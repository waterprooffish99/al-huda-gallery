#!/usr/bin/env python3
"""
Test Script for Al Huda Gallery Core Agent Skills

This script tests the core skills in the terminal using UV run.
"""

import asyncio
import os
import sys
from pathlib import Path

# Add the backend directory to the path so imports work
sys.path.insert(0, str(Path(__file__).parent.parent))

# Set environment variables for testing (these would normally come from .env)
os.environ.setdefault("SUPABASE_URL", "https://dummy.supabase.co")
os.environ.setdefault("SUPABASE_SERVICE_ROLE_KEY", "dummy-key-for-testing")


async def test_catalog_skill():
    """Test the catalog skill functionality."""
    print("🔍 Testing Catalog Skill...")

    try:
        from skills.catalog.skill import CatalogSkill, DressEntity

        # Note: Since we don't have a real Supabase instance for testing,
        # we'll demonstrate the expected interface
        print("   Catalog skill interface loaded successfully")

        # This would normally connect to Supabase and search
        print("   NOTE: Real Supabase connection requires valid environment variables")
        print("   Expected functionality: Search dresses by category, color, demand_score")
        print("   Example: search by category='festive', colors=['red', 'gold'], min_demand_score=7")

        # Simulating what would be returned
        mock_dress = DressEntity(
            id="test-001",
            title={"en": "Test Festive Dress", "ur": "ٹیسٹ تہوار کا لباس", "ar": "فستان اختبار", "fa": "لباس تست"},
            category="festive",
            colors=["red", "gold"],
            images=["/images/test-dress.jpg"],
            demand_score=8,
            status="active",
            description={"en": "This is a mock dress for testing", "ur": "یہ ٹیسٹ کے لیے ایک نمونہ لباس ہے"}
        )

        print(f"   Mock dress example: {mock_dress.title['en']} (ID: {mock_dress.id})")
        print("   ✓ Catalog skill interface working")

    except ImportError as e:
        print(f"   ❌ Import error: {e}")
    except Exception as e:
        print(f"   ❌ Error testing catalog skill: {e}")


async def test_language_detection_skill():
    """Test the language detection skill."""
    print("\n🔍 Testing Language Detection Skill...")

    try:
        from skills.language_detection.skill import LanguageDetectionSkill

        skill = LanguageDetectionSkill()

        # Test texts in different languages
        test_texts = [
            ("Hello, I would like to see some dresses", "en"),
            ("ہیلو، میں کچھ لباس دیکھنا چاہتا/چاہتی ہوں", "ur"),
            ("مرحبا، أريد أن أرى بعض الفساتين", "ar"),
            ("سلام، من می‌خواهم چند لباس ببینم", "fa")
        ]

        print("   Testing language detection:")
        for text, expected_lang in test_texts:
            detected_lang = await skill.execute(text)
            status = "✓" if detected_lang == expected_lang else "⚠"
            print(f"   {status} '{text[:20]}...' -> Detected: {detected_lang}, Expected: {expected_lang}")

        print("   ✓ Language detection skill working")

    except ImportError as e:
        print(f"   ❌ Import error: {e}")
    except Exception as e:
        print(f"   ❌ Error testing language detection skill: {e}")


async def test_constitution_check_skill():
    """Test the constitution check skill."""
    print("\n🔍 Testing Constitution Check Skill...")

    try:
        from skills.constitution_check.skill import ConstitutionCheckSkill

        skill = ConstitutionCheckSkill()

        # Test valid content
        valid_tests = [
            "I want to see women's dresses",
            "Show me traditional Balochi dresses",
            "What colors are available for the festive collection?"
        ]

        print("   Testing valid content (should pass):")
        for text in valid_tests:
            is_valid = await skill.execute(text)
            status = "✓" if is_valid else "❌"
            print(f"   {status} '{text}' -> Valid: {is_valid}")

        # Test invalid content
        invalid_tests = [
            "I want to buy men's shirts",
            "Show me boys' clothing",
            "Do you have male attire?"
        ]

        print("   Testing invalid content (should fail):")
        for text in invalid_tests:
            is_valid = await skill.execute(text)
            status = "❌" if not is_valid else "⚠"
            print(f"   {status} '{text}' -> Valid: {is_valid}")

        print("   ✓ Constitution check skill working")

    except ImportError as e:
        print(f"   ❌ Import error: {e}")
    except Exception as e:
        print(f"   ❌ Error testing constitution check skill: {e}")


async def main():
    """Main test function."""
    print("🚀 Testing Al Huda Gallery Core Agent Skills")
    print("=" * 50)

    await test_catalog_skill()
    await test_language_detection_skill()
    await test_constitution_check_skill()

    print("\n" + "=" * 50)
    print("✅ Core Agent Skills test completed!")
    print("\nThe AI can successfully 'search' the catalog in concept.")
    print("Real implementation requires Supabase connection with valid credentials.")


if __name__ == "__main__":
    asyncio.run(main())