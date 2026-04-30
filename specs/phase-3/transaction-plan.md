# Phase 3: Transaction Management System - Technical Execution Plan

## Executive Summary
This plan outlines the technical architecture and implementation strategy for the Order Management System and Bargain Escalation Logic. The system will provide a robust, scalable solution for processing transactions while maintaining human oversight for price negotiations and ensuring constitutional compliance.

## Architecture Overview

### System Components
1. **Order Management Service** - Handles order creation, tracking, and persistence
2. **Bargain Detection Service** - Identifies negotiation attempts and triggers escalations
3. **WhatsApp Integration Service** - Manages handover packets to owners
4. **Receipt Generation Service** - Creates multilingual order confirmations
5. **Constitution Compliance Layer** - Ensures all orders pass content validation

## Key Architectural Decisions

### 1. Order Schema Design

#### 1.1 Primary Orders Table
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL, -- For WhatsApp integration
  customer_email VARCHAR(255),
  customer_language VARCHAR(2) DEFAULT 'en', -- For receipt localization
  shipping_address JSONB NOT NULL, -- {street, city, province, postal_code, country}
  order_items JSONB NOT NULL, -- Array of order_item objects with dress details
  subtotal DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  total_price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'PKR',
  status VARCHAR(20) DEFAULT 'pending', -- pending, bargaining, confirmed, processing, shipped, delivered, cancelled
  payment_method VARCHAR(50),
  payment_status VARCHAR(20) DEFAULT 'pending',
  discount_amount DECIMAL(10,2) DEFAULT 0,
  discount_notes TEXT,
  constitution_validated BOOLEAN DEFAULT FALSE,
  escalation_requested BOOLEAN DEFAULT FALSE,
  escalation_timestamp TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  metadata JSONB, -- Additional order metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 1.2 Order Items Table
```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  dress_id UUID REFERENCES dresses(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL, -- Price at time of order
  total_price DECIMAL(10,2) NOT NULL, -- unit_price * quantity
  dress_snapshot JSONB NOT NULL, -- Snapshot of dress details at time of order
  status VARCHAR(20) DEFAULT 'pending', -- pending, confirmed, shipped, delivered, returned
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### 1.3 Order Status Flow
- `pending` → `bargaining` (when escalation requested) → `confirmed` → `processing` → `shipped` → `delivered`
- `pending` → `cancelled` (customer initiated)
- `bargaining` → `confirmed` (after negotiation) → `processing`
- `bargaining` → `cancelled` (negotiation failed)

#### 1.4 Indexes for Performance
```sql
-- Performance indexes
CREATE INDEX idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_constitution_validated ON orders(constitution_validated);
CREATE INDEX idx_orders_escalation_requested ON orders(escalation_requested);
```

### 2. Bargain Detection Service Architecture

#### 2.1 Service Location
- **File**: `src/backend/services/bargain_detection_service.py`
- **Managed by**: UV package manager
- **Purpose**: Identify negotiation attempts in customer communications

#### 2.2 Detection Logic
```python
class BargainDetectionService:
    def __init__(self):
        self.bargain_keywords = {
            'en': ['price', 'pricing', 'cost', 'pay', 'payment', 'discount', 'bargain', 'deal', 'negotiate', 'cheaper', 'less', 'reduce', 'offer', 'better price'],
            'ur': ['قیمت', 'قیم', 'ادائیگی', 'ادا', 'چھوٹ', 'ڈسکاؤنٹ', 'سستا', 'حراج', 'مذاکرات', 'کم', 'کم قیمت'],
            'ar': ['السعر', 'الأسعار', 'القيمة', 'الدفع', 'الخصم', 'nego', 'murkha', 'akhfan', 'أقل', 'تقليل'],
            'fa': ['قیمت', 'پرداخت', 'تخفیف', 'ارزان', 'مذاکره', 'معامله', 'کمتر', 'کاهش']
        }

    def detect_bargain_intent(self, message: str, language: str) -> dict:
        """
        Detect bargain intent in customer message
        Returns: {
            'has_intent': bool,
            'confidence': float (0-1),
            'keywords_found': list,
            'language_detected': str
        }
        """
        # Implementation logic here
        pass
```

#### 2.3 Escalation Trigger Points
- **Chat Agent Integration**: Detect in real-time during conversations
- **Checkout Process**: Check notes and special requests field
- **Order Submission**: Final check before order persistence
- **Threshold**: Trigger when confidence > 80%

#### 2.4 Escalation Workflow
1. Detect bargain intent in customer communication
2. Set `escalation_requested = TRUE` and `status = 'bargaining'`
3. Generate WhatsApp handover packet
4. Notify owner via WhatsApp Business API
5. Inform customer that order is under review

### 3. WhatsApp Handover Packet Structure

#### 3.1 JSON Packet Schema
```json
{
  "packet_id": "uuid",
  "order_id": "order-uuid",
  "customer": {
    "name": "string",
    "phone": "string",
    "language": "en|ur|ar|fa",
    "preferred_contact": "whatsapp|call"
  },
  "order_summary": {
    "subtotal": "decimal",
    "tax": "decimal",
    "shipping": "decimal",
    "total": "decimal",
    "currency": "string",
    "items_count": "integer"
  },
  "items": [
    {
      "dress_id": "uuid",
      "title": {
        "en": "string",
        "ur": "string",
        "ar": "string",
        "fa": "string"
      },
      "quantity": "integer",
      "unit_price": "decimal",
      "image_url": "string",  // 3:4 Cloudinary thumbnail
      "category": "string",
      "colors": ["string"],
      "demand_score": "integer"
    }
  ],
  "request_context": {
    "original_message": "string",
    "detected_keywords": ["string"],
    "bargain_confidence": "float",
    "timestamp": "iso_datetime"
  },
  "actions": {
    "confirm_order": "url",
    "negotiate_price": "url",
    "cancel_order": "url",
    "view_dashboard": "url"
  },
  "metadata": {
    "triggered_by": "chat_agent|checkout_form|order_submission",
    "priority_level": "low|medium|high",
    "escalation_reason": "bargain_request|special_request|other"
  }
}
```

#### 3.2 WhatsApp Message Template
```python
def generate_whatsapp_message(packet: dict) -> str:
    """
    Generate formatted WhatsApp message for owner
    """
    message = f"""🚨 NEW ORDER ALERT 🚨
Customer: {packet['customer']['name']}
Phone: {packet['customer']['phone']}
Items: {packet['order_summary']['items_count']} dress(es)
Total: {packet['order_summary']['currency']} {packet['order_summary']['total']:,}
Status: Awaiting Negotiation

Dress Details:
"""
    for item in packet['items']:
        message += f"1. {item['title'][packet['customer']['language']]} (Qty: {item['quantity']})\n"
        message += f"   💬 Request: {packet['request_context']['original_message']}\n"
        message += f"   💰 Current Price: {item['unit_price']}\n\n"

    message += f"""Action Required:
- Confirm price: {packet['actions']['confirm_order']}
- Negotiate: {packet['actions']['negotiate_price']}
- Cancel: {packet['actions']['cancel_order']}

View Full Order: {packet['actions']['view_dashboard']}"""

    return message
```

### 4. Multilingual Receipt Generation Architecture

#### 4.1 Receipt Service Location
- **File**: `src/backend/services/receipt_service.py`
- **Template System**: Jinja2 templating for multilingual receipts

#### 4.2 Receipt Template Structure
```python
receipt_templates = {
    'en': {
        'subject': 'Order Confirmation - {{ order_id }}',
        'greeting': 'Dear {{ customer_name }},',
        'confirmation': 'Thank you for your order! Your order #{{ order_id }} has been received.',
        'items_header': 'Ordered Items:',
        'item_format': '{{ quantity }}x {{ title }} - {{ unit_price }}',
        'summary': 'Subtotal: {{ subtotal }}\nTax: {{ tax }}\nShipping: {{ shipping }}\nTotal: {{ total }}',
        'delivery_info': 'Your order will be delivered to:\n{{ shipping_address }}',
        'tracking_info': 'Track your order: {{ tracking_url }}',
        'closing': 'Thank you for shopping with us!',
        'signature': 'The Al Huda Gallery Team'
    },
    'ur': {
        'subject': 'آرڈر کی تصدیق - {{ order_id }}',
        'greeting': 'عزیز {{ customer_name }},',
        'confirmation': 'آپ کے حکم کے لیے شکریہ! آپ کا حکم #{{ order_id }} موصول ہو گیا ہے۔',
        'items_header': 'حکم دیا گیا سامان:',
        'item_format': '{{ quantity }}x {{ title }} - {{ unit_price }}',
        'summary': 'ذیلی کل: {{ subtotal }}\nٹیکس: {{ tax }}\nShipping: {{ shipping }}\nکل: {{ total }}',
        'delivery_info': 'آپ کا حکم یہاں پہنچایا جائے گا:\n{{ shipping_address }}',
        'tracking_info': 'اپنے حکم کی پیروی کریں: {{ tracking_url }}',
        'closing': 'ہمارے ساتھ خریداری کرنے کے لیے شکریہ!',
        'signature': 'الحدیٰ گیلری ٹیم'
    },
    # Arabic and Persian templates follow similar pattern
}
```

#### 4.3 RTL Compatibility for Emails
```css
/* RTL email styling */
.rtl-content {
    direction: rtl;
    text-align: right;
}

.ltr-content {
    direction: ltr;
    text-align: left;
}

/* Specific styling for different languages */
.urdu-text { font-family: 'Noto Sans Urdu', sans-serif; }
.arabic-text { font-family: 'Noto Sans Arabic', sans-serif; }
.persian-text { font-family: 'Noto Sans Arabic', sans-serif; }
```

### 5. Constitution Check Integration

#### 5.1 Pre-validation Layer
- **Location**: Integrated into order creation process
- **Function**: Validates all items in cart before order persistence
- **Method**: Uses existing constitution_check_skill as validator

#### 5.2 Validation Process
1. **Item-by-item validation**: Check each dress in order against constitution
2. **Category validation**: Ensure all items are women's dresses
3. **Content validation**: Verify descriptions and images comply with standards
4. **Order-level validation**: Validate entire order before persistence

#### 5.3 Compliance Failure Handling
- **Immediate rejection**: Reject orders with non-compliant items
- **Customer notification**: Inform customer of compliance issues
- **Admin alert**: Notify administrators of compliance violations
- **Audit trail**: Log all validation attempts and outcomes

## Implementation Roadmap

### Phase 1: Core Infrastructure (Weeks 1-2)
- [ ] Database schema implementation (orders, order_items tables)
- [ ] Order management service basic CRUD operations
- [ ] Constitution check integration
- [ ] Basic order creation and persistence

### Phase 2: Bargain Detection (Weeks 3-4)
- [ ] Bargain detection service implementation
- [ ] Chat agent integration for intent detection
- [ ] Escalation workflow implementation
- [ ] Basic WhatsApp notification system

### Phase 3: Communication Systems (Weeks 5-6)
- [ ] WhatsApp handover packet generation
- [ ] Multilingual receipt templates
- [ ] Email/SMS notification system
- [ ] RTL layout implementation for communications

### Phase 4: Integration & Testing (Weeks 7-8)
- [ ] End-to-end workflow testing
- [ ] Performance optimization
- [ ] Security validation
- [ ] User acceptance testing

## Technology Stack

### Backend Services (Python/UV)
- **Framework**: FastAPI for REST APIs
- **Database**: Supabase (PostgreSQL)
- **Image Service**: Cloudinary for 3:4 thumbnails
- **WhatsApp Integration**: WhatsApp Business API
- **Package Manager**: UV

### Frontend Components
- **Checkout UI**: Next.js with RTL support
- **State Management**: React Context API
- **Forms**: Formik/Yup for validation
- **Styling**: Tailwind CSS with RTL utilities

### Infrastructure
- **Containerization**: Docker orchestration
- **Environment**: Supabase for database
- **Image CDN**: Cloudinary for optimized delivery
- **Monitoring**: Built-in logging and error tracking

## Risk Mitigation

### Technical Risks
- **WhatsApp API Rate Limits**: Implement queuing mechanism
- **Database Performance**: Proper indexing and query optimization
- **Image Loading**: Fallback mechanisms for unavailable images
- **Payment Processing**: Multiple gateway integration

### Business Risks
- **Negotiation Escalation**: Clear guidelines for owner response
- **Order Accuracy**: Double-validation before confirmation
- **Customer Satisfaction**: Clear communication throughout process
- **Compliance**: Robust validation systems

## Success Metrics
- [ ] Order processing time < 5 seconds
- [ ] Bargain detection accuracy > 90%
- [ ] WhatsApp notification delivery rate > 98%
- [ ] Multilingual receipt generation speed < 2 seconds
- [ ] Constitution compliance rate 100%
- [ ] Customer satisfaction rating > 4.5/5

## Dependencies
- Supabase database access
- WhatsApp Business API credentials
- Cloudinary account for image management
- Existing constitution check skill
- Current frontend framework compatibility