# Phase 3: Transactions & Order Management - Specification

## Overview
This specification defines the requirements for implementing Smart Checkout (T6.1) and Order Management System (T6.2) for the Al Huda Gallery platform. The system will provide streamlined checkout experiences while maintaining proper order tracking and human oversight for negotiations.

## Objective
Define comprehensive requirements for transaction processing and order management system that enables seamless purchasing while maintaining human involvement for price negotiations and special requests.

## Requirements

### 1. Quick Checkout Flow
#### 1.1 Streamlined Mobile Experience
- **Single-page checkout interface** optimized for mobile users
- **Progressive disclosure** of form fields to minimize cognitive load
- **Touch-friendly controls** with appropriate sizing (minimum 44px tap targets)
- **Autofill support** for shipping and billing information
- **Guest checkout capability** without mandatory account creation
- **Express payment options** (Apple Pay, Google Pay, etc.) where available

#### 1.2 Checkout Form Elements
- **Customer Information Section**
  - Name (required)
  - Phone number (required, with WhatsApp integration)
  - Email address (optional)
  - Shipping address with country selection
  - Special delivery instructions field

- **Payment Method Selection**
  - Cash on Delivery (primary option for local customers)
  - Digital payment gateway integration (to be defined)
  - Payment security indicators

- **Order Summary Display**
  - Itemized list with Cloudinary 3:4 thumbnails
  - Price breakdown (item cost, taxes, shipping)
  - Total amount calculation

#### 1.3 Mobile Optimization Features
- **Sticky order summary** that remains visible during form completion
- **Smart keyboards** that adapt to input types (numeric for phone, email keyboard for emails)
- **One-time password (OTP) integration** for phone verification
- **Offline capability** for basic cart persistence

### 2. Order Persistence
#### 2.1 Supabase Database Schema
- **orders table**
  ```sql
  CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255),
    shipping_address JSONB NOT NULL, -- Contains address fields
    order_items JSONB NOT NULL, -- Array of order item objects
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'PKR',
    status VARCHAR(20) DEFAULT 'pending', -- pending, confirmed, shipped, delivered, cancelled
    payment_method VARCHAR(50),
    payment_status VARCHAR(20) DEFAULT 'pending',
    notes TEXT,
    metadata JSONB, -- Additional order metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  );
  ```

- **order_items relationship**
  - Links to dresses table via dress_id
  - Stores snapshot of dress details at time of order (title, price, image URLs)
  - Quantity and any customization details

#### 2.2 Order Lifecycle Management
- **Order Creation**: Generated upon successful checkout submission
- **Status Transitions**:
  - `pending` → `confirmed` → `processing` → `shipped` → `delivered`
  - `pending` → `cancelled` (by customer or admin)
- **Order Updates**: Track all status changes with timestamps
- **Data Integrity**: Preserve order data even if underlying dress details change

#### 2.3 Customer Profile Integration
- **Anonymous Orders**: Support for guest checkout with phone/email identification
- **Favorite Items Link**: Option to convert user_favorites into order items
- **Order History**: Track customer's past orders for insights and loyalty programs

### 3. Human-in-the-Loop Escalation
#### 3.1 Bargain Detection Logic
- **Intent Classification**: Enhanced NLP to identify bargain/negotiation requests
- **Trigger Words**: Keywords in customer messages that indicate price negotiation
- **Context Analysis**: Consider conversation history and customer behavior
- **Escalation Criteria**: Automatically escalate when bargain intent confidence > 80%

#### 3.2 WhatsApp Order Summary Generation
- **Owner Notification**: Send WhatsApp message to owner (Salman) when escalation occurs
- **Summary Format**: Structured message with essential order information
- **Quick Actions**: Include links/buttons for immediate response options
- **Priority Indication**: Highlight urgent or high-value orders

#### 3.3 WhatsApp Message Template
```
🚨 NEW ORDER ALERT 🚨
Customer: [Name]
Phone: [Number]
Items: [Count] dress(es)
Total: [Amount]
Status: Awaiting Negotiation

Dress Details:
1. [Title in customer's language]
   [3:4 Thumbnail Image]
   Requested: [Specific request/adjustment]

Action Required:
- Confirm price: [LINK]
- Negotiate: [LINK]
- Cancel: [LINK]

View Full Order: [Dashboard Link]
```

#### 3.4 Escalation Workflow
- **Automatic Detection**: System identifies bargain intent during checkout
- **Summary Generation**: Creates comprehensive order summary with images
- **Notification Dispatch**: Sends WhatsApp notification to owner
- **Status Update**: Marks order as "awaiting_approval"
- **Customer Update**: Informs customer that order is under review

### 4. Photography Standard in Orders
#### 4.1 Cloudinary Image Integration
- **Thumbnail Preservation**: Store 3:4 aspect ratio thumbnails from Cloudinary at time of order
- **Image Quality**: Maintain sufficient resolution for clear identification
- **Alternative Formats**: Include web-optimized versions for different contexts
- **Backup Storage**: Ensure images remain accessible even if original is modified

#### 4.2 Order Summary Visuals
- **Item Visualization**: Display dress images prominently in order summaries
- **Multiple Angles**: Include multiple images if available (front, back, detail shots)
- **Quality Assurance**: Enable owner to visually confirm the exact dress being ordered
- **Customer Reference**: Allow customers to verify their selections visually

#### 4.3 Image Metadata
- **Transformation Tracking**: Log the exact Cloudinary transformations used
- **Version Control**: Track if images were updated after order placement
- **Fallback Mechanism**: Provide alternative display if primary images unavailable

### 5. RTL Layout Requirements
#### 5.1 Checkout Form RTL Support
- **Right-Aligned Labels**: Form labels positioned on the right side for RTL languages
- **Text Alignment**: Proper text alignment based on language direction
- **Navigation Flow**: Logical progression from right to left
- **Visual Hierarchy**: Maintain clear information hierarchy in RTL context

#### 5.2 Order Display RTL Support
- **Summary Formatting**: Proper alignment of order details for RTL languages
- **Currency Display**: Correct positioning of currency symbols
- **Address Formatting**: Appropriate layout for RTL address display
- **Button Placement**: Logical positioning of action buttons

### 6. Constitution Compliance
#### 6.1 Women's Dresses Filter
- **Pre-checkout Validation**: Ensure all items in cart pass "Women's Dresses Only" filter
- **Content Verification**: Double-check that no inappropriate items are processed
- **Category Confirmation**: Verify all items belong to approved dress categories
- **Automated Rejection**: Automatically reject orders containing non-compliant items

#### 6.2 Compliance Checks
- **Real-time Validation**: Validate items during checkout process
- **Final Verification**: Last check before order submission
- **Audit Trail**: Log all compliance checks for accountability
- **Alert System**: Notify administrators of any compliance issues

## Technical Constraints

### 1. Infrastructure Requirements
- **UV Backend Management**: All backend services managed through UV package manager
- **Docker Orchestration**: Maintain existing Docker containerization approach
- **Supabase Integration**: Leverage existing Supabase infrastructure
- **Cloudinary Continuity**: Continue using existing image optimization services

### 2. Performance Requirements
- **Checkout Speed**: Complete checkout within 2 minutes for typical orders
- **Response Times**: API responses under 500ms for order operations
- **Scalability**: Support 100+ concurrent checkout sessions
- **Reliability**: 99.9% uptime for order processing systems

### 3. Security Requirements
- **Data Protection**: Encrypt sensitive customer information
- **Payment Security**: Follow PCI DSS guidelines for payment processing
- **Access Control**: Role-based access for order management
- **Privacy Compliance**: Adhere to local data protection regulations

## Implementation Phases

### Phase 1: Core Checkout Infrastructure
- Database schema implementation
- Basic checkout UI components
- Order persistence functionality
- Basic constitution compliance

### Phase 2: Advanced Features
- Human-in-the-loop escalation
- WhatsApp integration
- Photography standard implementation
- RTL layout perfection

### Phase 3: Optimization & Enhancement
- Performance tuning
- Mobile optimization
- Advanced analytics
- Customer experience improvements

## Success Criteria
- [ ] Streamlined checkout flow with <2 minute completion time
- [ ] Reliable order persistence with 99.9% data integrity
- [ ] Effective human escalation for negotiation scenarios
- [ ] Proper image display in order summaries
- [ ] Perfect RTL layout support
- [ ] 100% constitution compliance for women's dresses only
- [ ] Seamless UV and Docker integration

## Dependencies
- Existing Supabase database infrastructure
- Cloudinary image optimization service
- WhatsApp Business API access
- Current frontend framework (Next.js)
- Backend Python services

## Risks & Mitigations
- **Payment Gateway Integration**: Research and select appropriate local payment providers
- **WhatsApp API Reliability**: Implement fallback notification methods
- **Image Storage Costs**: Optimize image transformations to control costs
- **Checkout Abandonment**: Implement cart recovery mechanisms