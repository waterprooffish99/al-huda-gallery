"""
Enhanced Sales Assistant Agent for Al Huda Gallery with Inventory Intelligence

Orchestrates the skills to handle customer inquiries with inventory awareness.
Takes user messages, runs language detection, constitution check, and intent classification.
Now includes inventory status checks and smart suggestions when items are out of stock.
"""

import asyncio
import re
from typing import Dict, List, Optional, Tuple, Any
from enum import Enum
from loguru import logger

from src.backend.skills.language_detection.skill import LanguageDetectionSkill
from src.backend.skills.catalog.skill import CatalogSkill
from src.backend.skills.constitution_check.skill import ConstitutionCheckSkill
from src.backend.services.inventory_service import get_inventory_service, InventoryService


class Intent(Enum):
    """Possible intents for customer messages."""
    SEE_DESIGNS = "see_designs"
    ASK_ABOUT_COLOR_CATEGORY = "ask_about_color_category"
    ASK_ABOUT_PRICE_BARGAINING = "ask_about_price_bargaining"
    ASK_ABOUT_AVAILABILITY = "ask_about_availability"
    GENERAL_INQUIRY = "general_inquiry"
    ESCALATE_TO_HUMAN = "escalate_to_human"


class HandoverPacket:
    """Container for handover information when escalating to human."""

    def __init__(self, customer_message: str, detected_language: str,
                 context: Dict[str, Any] = None, urgency_level: int = 1):
        self.customer_message = customer_message
        self.detected_language = detected_language
        self.context = context or {}
        self.urgency_level = urgency_level  # 1-5 scale
        self.timestamp = asyncio.get_event_loop().time()


class EnhancedSalesAssistantAgent:
    """Main agent that orchestrates skills to handle customer inquiries with inventory intelligence."""

    def __init__(self):
        self.language_detection_skill = LanguageDetectionSkill()
        self.catalog_skill = CatalogSkill()
        self.constitution_check_skill = ConstitutionCheckSkill()
        self.inventory_service = get_inventory_service()

        # Keywords that trigger escalation to human
        self.escalation_keywords = {
            'en': ['price', 'pricing', 'cost', 'pay', 'payment', 'discount', 'bargain', 'deal', 'negotiate', 'cheaper'],
            'ur': ['قیمت', 'قیم', 'ادائیگی', 'ادا', 'چھوٹ', 'ڈسکاؤنٹ', 'سستا', 'حراج', 'مذاکرات'],
            'ar': ['السعر', 'الأسعار', 'القيمة', 'الدفع', 'الخصم', 'nego', 'murkha', 'akhfan'],
            'fa': ['قیمت', 'پرداخت', 'تخفیف', 'ارزان', 'مذاکره', 'معامله']
        }

    async def process_message(self, user_message: str) -> Dict[str, Any]:
        """
        Process a user message through the agent pipeline with inventory intelligence.

        Args:
            user_message: The message from the customer

        Returns:
            Dictionary containing response, detected language, intent, and any handover packet
        """
        try:
            logger.info(f"Processing user message: {user_message}")

            # Step 1: Detect language
            detected_language = await self.language_detection_skill.execute(user_message)
            logger.info(f"Detected language: {detected_language}")

            # Step 2: Check constitution compliance
            is_compliant = await self.constitution_check_skill.validate_response(user_message)
            if not is_compliant:
                # Generate appropriate response for non-compliant content
                response = await self.generate_constitutional_response(detected_language)
                return {
                    "response": response,
                    "language": detected_language,
                    "intent": Intent.GENERAL_INQUIRY,
                    "handover_packet": None,
                    "catalog_results": None
                }

            # Step 3: Classify intent
            intent = await self.classify_intent(user_message, detected_language)
            logger.info(f"Classified intent: {intent.value}")

            # Step 4: Handle escalation intent
            if intent == Intent.ESCALATE_TO_HUMAN:
                handover_packet = HandoverPacket(
                    customer_message=user_message,
                    detected_language=detected_language,
                    context={"original_intent": intent.value},
                    urgency_level=3
                )

                escalation_response = await self.generate_escalation_response(detected_language)
                return {
                    "response": escalation_response,
                    "language": detected_language,
                    "intent": intent,
                    "handover_packet": handover_packet,
                    "catalog_results": None
                }

            # Step 5: Handle catalog-based intents with inventory awareness
            catalog_results = None
            suggested_alternatives = None

            if intent in [Intent.SEE_DESIGNS, Intent.ASK_ABOUT_COLOR_CATEGORY, Intent.ASK_ABOUT_AVAILABILITY]:
                # First handle the catalog request
                catalog_results = await self.handle_catalog_request(user_message, detected_language)

                # If the user is asking about availability or specific items, check inventory status
                if intent == Intent.ASK_ABOUT_AVAILABILITY and catalog_results:
                    # Check if any requested items are out of stock and suggest alternatives
                    out_of_stock_items = []
                    for item in catalog_results:
                        availability = self.inventory_service.check_availability(item['id'])
                        if not availability['available']:
                            out_of_stock_items.append(item)

                    # For each out-of-stock item, find similar items
                    if out_of_stock_items:
                        suggested_alternatives = []
                        for item in out_of_stock_items:
                            similar_items = self.inventory_service.find_similar_items(item['id'], limit=3)
                            suggested_alternatives.extend(similar_items)

            # Step 6: Generate response based on intent with inventory intelligence
            response = await self.generate_response_with_inventory_intelligence(
                intent, detected_language, catalog_results, suggested_alternatives
            )

            return {
                "response": response,
                "language": detected_language,
                "intent": intent,
                "handover_packet": None,
                "catalog_results": catalog_results,
                "suggested_alternatives": suggested_alternatives
            }

        except Exception as e:
            logger.error(f"Error processing message: {e}")
            # Return a safe fallback response
            detected_language = await self.language_detection_skill.execute(user_message)
            fallback_response = await self.generate_fallback_response(detected_language)
            return {
                "response": fallback_response,
                "language": detected_language,
                "intent": Intent.GENERAL_INQUIRY,
                "handover_packet": None,
                "catalog_results": None,
                "suggested_alternatives": None
            }

    async def classify_intent(self, message: str, language: str) -> Intent:
        """Classify the intent of the user message."""
        message_lower = message.lower()

        # Check for escalation keywords in the detected language
        escalation_terms = self.escalation_keywords.get(language, [])
        for term in escalation_terms:
            if term in message_lower:
                return Intent.ESCALATE_TO_HUMAN

        # Check for availability-related keywords
        availability_keywords = {
            'en': ['available', 'in stock', 'out of stock', 'sold out', 'buy', 'purchase', 'order', 'ready'],
            'ur': ['دستیاب', 'اسٹاک میں', 'فروخت', 'خرید', 'حکم'],
            'ar': ['متاح', 'متوفر', 'غير متوفر', 'مباع', 'يشتري', 'شراء'],
            'fa': ['موجود', 'در انبار', 'فروخته', 'خرید', 'سفارش']
        }

        availability_terms = availability_keywords.get(language, []) + availability_keywords['en']
        for term in availability_terms:
            if term in message_lower:
                return Intent.ASK_ABOUT_AVAILABILITY

        # Check for design-related keywords
        design_keywords = {
            'en': ['show', 'see', 'design', 'dress', 'collection', 'fashion', 'style', 'look', 'want'],
            'ur': ['دکھائیں', 'دیکھنا', 'ڈیزائن', 'لباس', 'کلکشن', 'فیشن', 'اسٹائل'],
            'ar': ['أرني', 'أظهر', 'تصميم', 'فستان', 'مجموعة', 'موضة', 'نمط'],
            'fa': ['نشان', 'دیدن', 'طراحی', 'لباس', 'مجموعه', 'مد', 'سبک']
        }

        design_terms = design_keywords.get(language, []) + design_keywords['en']
        for term in design_terms:
            if term in message_lower:
                return Intent.SEE_DESIGNS

        # Check for color/category related keywords
        color_cat_keywords = {
            'en': ['color', 'colour', 'red', 'blue', 'green', 'yellow', 'pink', 'purple', 'black', 'white',
                   'category', 'type', 'kind', 'variety', 'available'],
            'ur': ['رنگ', 'قسم', 'قسمیں', 'دستیاب'],
            'ar': ['لون', 'الوان', 'فئة', 'نوع', 'متوفر'],
            'fa': ['رنگ', 'دسته', 'نوع', 'موجود']
        }

        color_cat_terms = color_cat_keywords.get(language, []) + color_cat_keywords['en']
        for term in color_cat_terms:
            if term in message_lower:
                return Intent.ASK_ABOUT_COLOR_CATEGORY

        # Default to general inquiry or see designs if it seems like they want to browse
        if any(word in message_lower for word in ['have', 'any', 'some', 'what']):
            return Intent.SEE_DESIGNS

        return Intent.GENERAL_INQUIRY

    async def handle_catalog_request(self, message: str, language: str) -> Optional[List[Dict]]:
        """Handle catalog search requests based on the message."""
        try:
            # Extract potential filters from the message
            category_filter = await self.extract_category_from_message(message, language)
            color_filters = await self.extract_colors_from_message(message, language)
            demand_filter = await self.extract_demand_from_message(message, language)

            # Search the catalog
            results = await self.catalog_skill.execute(
                category=category_filter,
                colors=color_filters,
                min_demand_score=demand_filter,
                limit=5  # Limit to 5 results for readability
            )

            # Filter results to ensure constitutional compliance
            compliant_results = await self.constitution_check_skill.validate_catalog_result(results)

            # Convert to dictionary format for response
            catalog_data = []
            for dress in compliant_results:
                catalog_data.append({
                    'id': dress.id,
                    'title': dress.title,
                    'category': dress.category,
                    'colors': dress.colors,
                    'images': dress.images[:2],  # Just first 2 images
                    'demand_score': dress.demand_score,
                    'description': dress.description
                })

            return catalog_data

        except Exception as e:
            logger.error(f"Error handling catalog request: {e}")
            return None

    async def extract_category_from_message(self, message: str, language: str) -> Optional[str]:
        """Extract category from user message."""
        message_lower = message.lower()

        categories = {
            'en': {
                'casual': ['casual', 'everyday', 'daily', 'simple'],
                'festive': ['festive', 'party', 'celebration', 'special', 'event'],
                'bridal': ['bridal', 'wedding', 'marriage', 'bride'],
                'traditional': ['traditional', 'classic', 'old', 'heritage', 'cultural'],
                'modern': ['modern', 'contemporary', 'new', 'fashionable', 'trendy']
            },
            'ur': {
                'casual': ['روزمرہ', 'ہلکا'],
                'festive': ['تہوار', 'جشن'],
                'bridal': ['دلہن', 'شادی'],
                'traditional': ['روایتی', 'کلاسک'],
                'modern': ['جدید', 'نیا']
            },
            'ar': {
                'casual': ['غير رسمي', 'كل يوم'],
                'festive': ['احتفالي', 'حفل', 'زفاف'],
                'bridal': ['زفاف', 'عروس'],
                'traditional': ['تقليدي', 'كلاسيكي'],
                'modern': ['حديث', 'متطور']
            },
            'fa': {
                'casual': ['روزمزه', 'ساده'],
                'festive': ['جشن', 'مهمانی'],
                'bridal': ['عروس', 'ازدواج'],
                'traditional': ['سنتی', 'کلاسیک'],
                'modern': ['مدرن', 'نوین']
            }
        }

        all_categories = categories.get(language, {})
        all_categories.update(categories['en'])  # Fallback to English

        for category, keywords in all_categories.items():
            for keyword in keywords:
                if keyword in message_lower:
                    return category

        return None

    async def extract_colors_from_message(self, message: str, language: str) -> Optional[List[str]]:
        """Extract colors from user message."""
        message_lower = message.lower()

        colors = {
            'en': {
                'burgundy': ['burgundy', 'wine', 'dark red'],
                'emerald': ['emerald', 'dark green', 'forest'],
                'amber': ['amber', 'golden', 'yellow'],
                'white': ['white', 'ivory'],
                'black': ['black'],
                'navy': ['navy', 'dark blue'],
                'gold': ['gold', 'golden']
            },
            'ur': {
                'burgundy': [' burgundy ', 'شرابی', 'سرخ'],
                'emerald': ['زمرود', 'سبز'],
                'amber': ['عنبر', 'سونا', 'پیلا'],
                'white': ['سفید'],
                'black': ['سیاہ'],
                'navy': ['نیوی', 'نیلا'],
                'gold': ['سونا', 'گولڈ']
            },
            'ar': {
                'burgundy': ['برغندي', 'نبيذي'],
                'emerald': ['زمردي', 'اخضر'],
                'amber': ['كهرمان', 'ذهبي'],
                'white': ['ابيض'],
                'black': ['اسود'],
                'navy': ['بحري', 'ازرق'],
                'gold': ['ذهبي']
            },
            'fa': {
                'burgundy': ['بورگوندی', 'شرابی', 'قرمز'],
                'emerald': ['زمرد', 'سبز'],
                'amber': ['کهربا', 'طلایی', 'زرد'],
                'white': ['سفید'],
                'black': ['سیاه'],
                'navy': ['سرمه‌ای', 'آبی'],
                'gold': ['طلایی']
            }
        }

        all_colors = colors.get(language, {})
        all_colors.update(colors['en'])  # Fallback to English

        found_colors = []
        for color, keywords in all_colors.items():
            for keyword in keywords:
                if keyword in message_lower:
                    found_colors.append(color)

        return found_colors if found_colors else None

    async def extract_demand_from_message(self, message: str, language: str) -> Optional[int]:
        """Extract demand score from message if requesting specific quality level."""
        message_lower = message.lower()

        if any(word in message_lower for word in ['best', 'top', 'high quality', 'premium', 'excellent', 'most popular']):
            return 8
        elif any(word in message_lower for word in ['good', 'nice', 'beautiful', 'pretty']):
            return 6
        elif any(word in message_lower for word in ['trending', 'popular', 'famous']):
            return 7

        return None

    async def generate_response_with_inventory_intelligence(
        self,
        intent: Intent,
        language: str,
        catalog_results: Optional[List[Dict]],
        suggested_alternatives: Optional[List[Dict]]
    ) -> str:
        """Generate an appropriate response based on intent, language, and inventory status."""

        # Base response generation
        base_response = await self.generate_response(intent, language, catalog_results)

        # Add inventory intelligence if there are suggested alternatives
        if suggested_alternatives:
            # Add the out-of-stock message with suggestions
            inventory_msg = await self.get_sold_out_message(language)
            base_response += f"\n\n{inventory_msg}\n\n"

            # Add suggested alternatives
            suggested_text = await self.format_suggested_items(suggested_alternatives, language)
            base_response += suggested_text

        return base_response

    async def generate_response(self, intent: Intent, language: str, catalog_results: Optional[List[Dict]]) -> str:
        """Generate an appropriate response based on intent and language."""

        # Al Huda Gallery i18n strings for responses
        responses = {
            'en': {
                Intent.SEE_DESIGNS: "Here are some beautiful Balochi dresses that match your interest:",
                Intent.ASK_ABOUT_COLOR_CATEGORY: "I found these dresses that match your color or category preference:",
                Intent.ASK_ABOUT_AVAILABILITY: "Here are the available dresses that match your request:",
                Intent.GENERAL_INQUIRY: "Thank you for your inquiry! We specialize in women's Balochi dresses. Would you like to see some designs?",
                Intent.ESCALATE_TO_HUMAN: "I'll connect you with our shop owner who can assist with pricing and negotiations."
            },
            'ur': {
                Intent.SEE_DESIGNS: "یہ کچھ خوبصورت بلوچی لباس ہیں جو آپ کی دلچسپی سے مماثل ہیں:",
                Intent.ASK_ABOUT_COLOR_CATEGORY: "میں نے وہ لباس تلاش کر لیے ہیں جو آپ کے رنگ یا زمرے کی ترجیح سے مماثل ہیں:",
                Intent.ASK_ABOUT_AVAILABILITY: "یہ وہ دستیاب لباس ہیں جو آپ کی درخواست سے مماثل ہیں:",
                Intent.GENERAL_INQUIRY: "آپ کی استفسار کے لیے شکریہ! ہم خواتین کے بلوچی لباس کے ماہر ہیں۔ کیا آپ کچھ ڈیزائن دیکھنا چاہیں گی؟",
                Intent.ESCALATE_TO_HUMAN: "میں آپ کو ہمارے دکان دار سے جوڑوں گا جو قیمت اور مذاکرات میں آپ کی مدد کر سکتے ہیں۔"
            },
            'ar': {
                Intent.SEE_DESIGNS: "إليك بعض الفساتين البلوشية الجميلة التي تتطابق مع اهتمامك:",
                Intent.ASK_ABOUT_COLOR_CATEGORY: "وجدت هذه الفساتين التي تتطابق مع تفضيلاتك للون أو الفئة:",
                Intent.ASK_ABOUT_AVAILABILITY: "إليك الفساتين المتوفرة التي تتطابق مع طلبك:",
                Intent.GENERAL_INQUIRY: "شكرًا للاستفسار! نحن متخصصون في فساتين بلوشية نسائية. هل ترغبين في مشاهدة بعض التصاميم؟",
                Intent.ESCALATE_TO_HUMAN: "سأقوم بتوصيلك بصاحب المتجر الذي يمكنه مساعدتك في تحديد الأسعار والتفاوض."
            },
            'fa': {
                Intent.SEE_DESIGNS: "این لباس‌های زیبای بلوچی است که با علاقه‌مندی شما مطابقت دارد:",
                Intent.ASK_ABOUT_COLOR_CATEGORY: "من این لباس‌هایی را پیدا کردم که با ترجیح رنگ یا دسته شما مطابقت دارد:",
                Intent.ASK_ABOUT_AVAILABILITY: "این لباس‌های موجود است که با درخواست شما مطابقت دارد:",
                Intent.GENERAL_INQUIRY: "بابت استعلام شما متشکرم! ما در لباس‌های زنانه بلوچی متخصص هستیم. آیا مایلید طرح‌هایی را ببینید؟",
                Intent.ESCALATE_TO_HUMAN: "من شما را به صاحب فروشگاه متصل می‌کنم که می‌تواند در قیمت‌گذاری و چانه‌زنی به شما کمک کند."
            }
        }

        # Get the base response
        base_response = responses.get(language, responses['en']).get(intent, responses['en'][Intent.GENERAL_INQUIRY])

        # Add catalog results if available
        if catalog_results and intent in [Intent.SEE_DESIGNS, Intent.ASK_ABOUT_COLOR_CATEGORY, Intent.ASK_ABOUT_AVAILABILITY]:
            result_descriptions = []
            for dress in catalog_results:
                title = dress['title'].get(language, dress['title'].get('en', 'Untitled'))
                category = dress['category']
                colors_str = ', '.join(dress['colors'])
                result_descriptions.append(f"- {title} ({category}, colors: {colors_str})")

            if result_descriptions:
                results_text = '\n'.join(result_descriptions[:3])  # Show max 3 results
                base_response += f"\n\n{results_text}"

                if len(catalog_results) > 3:
                    base_response += f"\n\n... and {len(catalog_results) - 3} more designs"

        return base_response

    async def get_sold_out_message(self, language: str) -> str:
        """Get the sold out message in the appropriate language."""
        messages = {
            'en': "I am sorry, that specific piece is sold out, but based on your interest, I recommend these 3 Trending designs...",
            'ur': "معذرت، یہ خاص ٹکڑا فروخت ہو چکا ہے، لیکن آپ کی دلچسپی کے پیش نظر، میں آپ کو 3 مقبول ڈیزائن کی سفارش کرتا ہوں...",
            'ar': "عذرًا، تم بيع هذا القطعة المحددة، ولكن بناءً على اهتمامك، أوصي بهذه التصاميم الثلاثة الشائعة...",
            'fa': "متاسفم، آن قطعه خاص فروخته شده است، اما بر اساس علاقه شما، پیشنهاد این 3 طرح پرطرفدار را می‌دهم..."
        }
        return messages.get(language, messages['en'])

    async def format_suggested_items(self, suggested_items: List[Dict], language: str) -> str:
        """Format the suggested items for display."""
        if not suggested_items:
            return ""

        # Get the "You might also like" message
        also_like_msg = {
            'en': "You might also like:",
            'ur': "آپ کو یہ بھی پسند آ سکتا ہے:",
            'ar': "قد يعجبك أيضًا:",
            'fa': "ممکن است شما هم از این موارد لذت ببرید:"
        }
        message = also_like_msg.get(language, also_like_msg['en']) + "\n\n"

        # Format up to 3 suggested items
        for i, item in enumerate(suggested_items[:3]):
            title = item['title'].get(language, item['title'].get('en', 'Untitled'))
            category = item['category']
            colors_str = ', '.join(item['colors'])
            message += f"{i+1}. {title} ({category}, colors: {colors_str})\n"

        return message.rstrip()

    async def generate_escalation_response(self, language: str) -> str:
        """Generate response when escalating to human."""
        responses = {
            'en': "I understand you're interested in pricing or payment details. Let me connect you with our shop owner who can provide accurate information and assist with negotiations.",
            'ur': "میں سمجھ سکتا ہوں کہ آپ قیمت یا ادائیگی کی تفصیلات میں دلچسپی رکھتے ہیں۔ مجھے اپنے دکان دار سے جوڑیں جو درست معلومات فراہم کر سکتے ہیں اور مذاکرات میں مدد کر سکتے ہیں۔",
            'ar': "أفهم أنك مهتم بتفاصيل السعر أو الدفع. دعني أوصلك بصاحب المتجر الذي يمكنه تقديم المعلومات الدقيقة ومساعدتك في التفاوض.",
            'fa': "من متوجه می‌شوم که شما به جزئیات قیمت یا پرداخت علاقه‌مندید. من شما را به صاحب فروشگاه متصل می‌کنم که می‌تواند اطلاعات دقیق ارائه دهد و در چانه‌زنی کمک کند."
        }

        return responses.get(language, responses['en'])

    async def generate_constitutional_response(self, language: str) -> str:
        """Generate response for non-compliant content."""
        responses = {
            'en': "Thank you for your interest! We specialize exclusively in women's Balochi dresses. How can I help you find the perfect women's dress today?",
            'ur': "آپ کی دلچسپی کے لیے شکریہ! ہم صرف خواتین کے بلوچی لباس کے ماہر ہیں۔ میں آج آپ کے لیے مکمل خاتون کا لباس تلاش کرنے میں کیسے مدد کر سکتا ہوں؟",
            'ar': "شكرًا لاهتمامك! نحن متخصصون فقط في فساتين بلوشية نسائية. كيف يمكنني مساعدتك في إيجاد الفستان النسائي المثالي اليوم؟",
            'fa': "بابت علاقه شما متشکرم! ما فقط در لباس‌های زنانه بلوچی متخصص هستیم. امروز چطور می‌توانم در پیدا کردن لباس زنانه ایده‌آل به شما کمک کنم؟"
        }

        return responses.get(language, responses['en'])

    async def generate_fallback_response(self, language: str) -> str:
        """Generate fallback response when something goes wrong."""
        responses = {
            'en': "Thank you for your message! I'm here to help you discover beautiful women's Balochi dresses. Could you tell me what kind of dress you're looking for?",
            'ur': "آپ کے پیغام کے لیے شکریہ! میں خوبصورت خواتین کے بلوچی لباس کو تلاش کرنے میں آپ کی مدد کے لیے یہاں ہوں۔ کیا آپ مجھے بتا سکتے ہیں کہ آپ کس قسم کا لباس تلاش کر رہے ہیں؟",
            'ar': "شكرًا لرسالتك! أنا هنا لمساعدتك في اكتشاف فساتين بلوشية نسائية جميلة. هل يمكنك أن تخبرني بنوع الفستان الذي تبحث عنه؟",
            'fa': "بابت پیام شما متشکرم! من اینجا هستم تا شما را در کشف لباس‌های زنانه بلوچی زیبا یاری کنم. آیا می‌توانید به من بگویید چه نوع لباسی را دنبال می‌کنید؟"
        }

        return responses.get(language, responses['en'])


# Test function for the enhanced agent
async def test_enhanced_sales_assistant():
    """Test the enhanced sales assistant agent with inventory intelligence."""
    print("🚀 Testing Enhanced Sales Assistant Agent with Inventory Intelligence...")

    agent = EnhancedSalesAssistantAgent()

    # Test the conversation flow: "Do you have red dresses in stock?"
    test_message = "Do you have red dresses in stock?"
    print(f"Input: {test_message}")

    result = await agent.process_message(test_message)

    print(f"Language detected: {result['language']}")
    print(f"Intent: {result['intent'].value}")
    print(f"Response: {result['response']}")

    if result['catalog_results']:
        print(f"Catalog results: {len(result['catalog_results'])} items")

    if result['suggested_alternatives']:
        print(f"Suggested alternatives: {len(result['suggested_alternatives'])} items")

    if result['handover_packet']:
        print("Handover packet created (escalation triggered)")

    print("✅ Enhanced Sales Assistant Agent test completed!")


if __name__ == "__main__":
    asyncio.run(test_enhanced_sales_assistant())