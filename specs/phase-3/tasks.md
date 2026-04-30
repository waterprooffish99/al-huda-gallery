# Phase 3: Transactions & Order Management - Implementation Tasks

## Overview
Detailed, testable task list for implementing T6.1 (Checkout), T6.2 (Order Management), and T6.3 (Bargain Escalation) features.

## Task Hierarchy
- T6.1: Smart Checkout Implementation
- T6.2: Order Management System
- T6.3: Bargain Escalation Logic

---

## T6.1: Smart Checkout Implementation

### T6.1.1: Data Foundation - Database Schema
**Objective**: Create Supabase migrations for orders and order_items tables

**Tasks**:
- [ ] Create `orders` table migration with all required fields (customer info, pricing, status, etc.)
- [ ] Create `order_items` table migration with proper relationships to orders and dresses
- [ ] Add indexes for performance optimization (customer_phone, status, created_at, constitution_validated)
- [ ] Implement foreign key constraints and referential integrity
- [ ] Test migration on development Supabase instance
- [ ] Verify table structure matches schema specification
- [ ] Document the database schema for future reference

**Acceptance Criteria**:
- Tables created successfully in Supabase
- All required fields present with correct data types
- Foreign key relationships properly established
- Performance indexes created and functional
- Migration can be rolled back and forth without errors

**Dependencies**: None
**Prerequisites**: Supabase access credentials

### T6.1.2: Checkout UI Components - Mobile-Optimized Form
**Objective**: Implement single-page checkout form optimized for mobile users

**Tasks**:
- [ ] Create `CheckoutPage` component with mobile-first responsive design
- [ ] Implement customer information section (name, phone, email, shipping address)
- [ ] Add payment method selection with Cash on Delivery as primary option
- [ ] Create order summary display with Cloudinary 3:4 thumbnails
- [ ] Implement progressive disclosure of form sections
- [ ] Add touch-friendly controls with appropriate sizing (44px tap targets)
- [ ] Implement autofill support for shipping and billing information
- [ ] Add guest checkout capability without mandatory account creation

**Acceptance Criteria**:
- Form renders properly on mobile devices
- All required fields are present and functional
- Touch targets meet accessibility standards
- Autocomplete works for known customer information
- Guest checkout flow completes successfully

**Dependencies**: T6.1.1
**Prerequisites**: Tailwind CSS RTL utilities configured

### T6.1.3: RTL Checkout UI Implementation
**Objective**: Ensure checkout UI displays correctly for RTL languages

**Tasks**:
- [ ] Implement right-aligned labels for RTL languages (Urdu, Arabic, Persian)
- [ ] Test text alignment for all checkout form elements in RTL context
- [ ] Verify navigation flow progression from right to left
- [ ] Ensure visual hierarchy maintains clarity in RTL context
- [ ] Test currency display positioning for RTL languages
- [ ] Verify address formatting for RTL languages
- [ ] Test button placement and logical positioning
- [ ] Validate form submission functionality in RTL context
- [ ] Create RTL-specific CSS classes for checkout elements

**Acceptance Criteria**:
- All labels aligned to the right for RTL languages
- Text properly aligned based on language direction
- Navigation flows logically from right to left
- Currency and pricing display correctly positioned
- All functionality works identically in RTL context

**Dependencies**: T6.1.2
**Prerequisites**: LocaleContext and RTL direction detection

### T6.1.4: Express Payment Integration
**Objective**: Add express payment options to checkout flow

**Tasks**:
- [ ] Research and implement Apple Pay integration where available
- [ ] Research and implement Google Pay integration where available
- [ ] Create express payment button components
- [ ] Add payment security indicators and trust badges
- [ ] Implement fallback to traditional payment methods
- [ ] Test express payment functionality across supported platforms
- [ ] Ensure security compliance for all payment methods

**Acceptance Criteria**:
- Express payment options available where supported
- Payment security indicators clearly visible
- Fallback to traditional methods works seamlessly
- All payment methods meet security standards

**Dependencies**: T6.1.2
**Prerequisites**: Payment gateway API access

### T6.1.5: Checkout Form Validation
**Objective**: Implement comprehensive validation for checkout form

**Tasks**:
- [ ] Add client-side validation for all required fields
- [ ] Implement phone number validation with WhatsApp compatibility
- [ ] Add email format validation
- [ ] Create shipping address validation
- [ ] Implement real-time validation feedback
- [ ] Add error message localization for all 4 languages
- [ ] Test validation with invalid data scenarios
- [ ] Ensure validation works in RTL context

**Acceptance Criteria**:
- All required fields validated before form submission
- Clear error messages displayed in user's language
- Validation works consistently across all languages
- Invalid data scenarios handled gracefully

**Dependencies**: T6.1.2, T6.1.3
**Prerequisites**: Validation libraries configured

---

## T6.2: Order Management System

### T6.2.1: Order Service Implementation
**Objective**: Create backend service for order management operations

**Tasks**:
- [ ] Create `src/backend/services/order_service.py` with CRUD operations
- [ ] Implement `create_order()` method with constitution validation
- [ ] Implement `get_order_by_id()` method with customer verification
- [ ] Implement `update_order_status()` method with state transition validation
- [ ] Implement `get_orders_by_customer()` method for order history
- [ ] Add proper error handling and logging
- [ ] Implement data sanitization and security measures
- [ ] Create unit tests for all service methods

**Acceptance Criteria**:
- All CRUD operations functional and secure
- Constitution validation integrated into order creation
- Proper error handling and logging implemented
- Unit tests cover all major functionality paths

**Dependencies**: T6.1.1
**Prerequisites**: Supabase client configured

### T6.2.2: Order API Endpoints
**Objective**: Create REST API endpoints for order management

**Tasks**:
- [ ] Create `src/backend/routes/order_routes.py` with all necessary endpoints
- [ ] Implement POST `/api/orders` for creating new orders
- [ ] Implement GET `/api/orders/{order_id}` for retrieving specific orders
- [ ] Implement PUT `/api/orders/{order_id}` for updating order status
- [ ] Implement GET `/api/orders/customer/{customer_phone}` for customer order history
- [ ] Add proper authentication and authorization checks
- [ ] Implement rate limiting for API endpoints
- [ ] Add request validation and sanitization
- [ ] Register routes with main application

**Acceptance Criteria**:
- All API endpoints functional and secure
- Proper authentication and authorization implemented
- Rate limiting prevents abuse
- Requests properly validated and sanitized

**Dependencies**: T6.2.1
**Prerequisites**: FastAPI framework configured

### T6.2.3: Order Status Management
**Objective**: Implement comprehensive order status lifecycle management

**Tasks**:
- [ ] Define and implement all order status transitions (pending → bargaining → confirmed → processing → shipped → delivered)
- [ ] Create status transition validation to prevent invalid state changes
- [ ] Implement automatic status updates for certain actions
- [ ] Add timestamp tracking for all status changes
- [ ] Create audit trail for order status changes
- [ ] Implement status-based notifications
- [ ] Add status summary functionality for order overview
- [ ] Test all possible status transition paths

**Acceptance Criteria**:
- All status transitions properly validated and implemented
- Invalid state changes prevented
- Timestamp tracking accurate for all changes
- Audit trail maintained for all status changes

**Dependencies**: T6.2.1, T6.2.2
**Prerequisites**: Database schema with status field

### T6.2.4: Order Persistence and Data Integrity
**Objective**: Ensure robust order data persistence and integrity

**Tasks**:
- [ ] Implement order item snapshots to preserve dress details at time of order
- [ ] Create backup mechanisms for order data
- [ ] Implement data consistency checks
- [ ] Add order validation to ensure all required fields are populated
- [ ] Create order cleanup routines for abandoned orders
- [ ] Implement order archival for completed orders
- [ ] Add data integrity verification for all order-related operations
- [ ] Test data persistence under various failure scenarios

**Acceptance Criteria**:
- Order item snapshots preserve dress details accurately
- Data integrity maintained under all scenarios
- Cleanup routines prevent database bloat
- Order data remains consistent across all operations

**Dependencies**: T6.2.1, T6.1.1
**Prerequisites**: Database schema with order_items table

### T6.2.5: Order History and Analytics
**Objective**: Implement customer order history and basic analytics

**Tasks**:
- [ ] Create customer order history endpoint
- [ ] Implement order search and filtering capabilities
- [ ] Add order statistics and basic analytics
- [ ] Create order export functionality for customers
- [ ] Implement order tracking for customers
- [ ] Add reorder functionality for previous purchases
- [ ] Create order summary dashboards for admins
- [ ] Test analytics accuracy with sample data

**Acceptance Criteria**:
- Customer order history accessible and accurate
- Search and filtering work efficiently
- Analytics provide meaningful insights
- Export functionality works reliably

**Dependencies**: T6.2.2, T6.2.3
**Prerequisites**: Completed order management endpoints

---

## T6.3: Bargain Escalation Logic

### T6.3.1: Bargain Brain - Detection Service
**Objective**: Implement UV-managed Python service for bargain detection

**Tasks**:
- [ ] Create `src/backend/services/bargain_detection_service.py`
- [ ] Implement multilingual keyword detection (EN, UR, AR, FA) for bargain terms
- [ ] Create confidence-based detection algorithm
- [ ] Implement real-time detection during chat conversations
- [ ] Add detection for checkout form notes and special requests
- [ ] Create detection for order submission notes
- [ ] Implement threshold setting (trigger when confidence > 80%)
- [ ] Add logging and monitoring for detection events
- [ ] Create unit tests for detection accuracy

**Acceptance Criteria**:
- Multilingual keyword detection functional for all 4 languages
- Confidence-based algorithm accurately identifies bargain attempts
- Real-time detection works during chat conversations
- Detection threshold properly configured
- Logging provides adequate monitoring data

**Dependencies**: None
**Prerequisites**: Python environment with UV package manager

### T6.3.2: Escalation Trigger and Workflow
**Objective**: Implement automated escalation workflow when bargain detected

**Tasks**:
- [ ] Modify order status to 'bargaining' when escalation triggered
- [ ] Set `escalation_requested = TRUE` and `escalation_timestamp`
- [ ] Create escalation queue for pending negotiations
- [ ] Implement escalation priority levels
- [ ] Add escalation timeout and retry mechanisms
- [ ] Create escalation notification system
- [ ] Implement customer notification about escalation
- [ ] Test escalation workflow with various scenarios

**Acceptance Criteria**:
- Order status properly updated when escalation triggered
- Escalation queue manages pending negotiations
- Customer notified appropriately about escalation
- Workflow handles various escalation scenarios

**Dependencies**: T6.3.1, T6.2.1
**Prerequisites**: Order management system

### T6.3.3: The "Packet" Skill - JSON Handover Packet
**Objective**: Create and verify JSON Handover Packet structure for WhatsApp notifications

**Tasks**:
- [ ] Define complete JSON packet schema with all required fields
- [ ] Include 3:4 Cloudinary image URLs for dress items
- [ ] Add customer information and order summary details
- [ ] Include request context and detected keywords
- [ ] Add action links for owner response options
- [ ] Create packet validation function
- [ ] Implement packet serialization to JSON
- [ ] **Terminal Test**: Verify packet structure in terminal using `uv run python test_packet.py`
- [ ] Create packet deserialization for receiving responses
- [ ] Add packet encryption for sensitive information

**Acceptance Criteria**:
- JSON packet contains all required fields as specified
- 3:4 Cloudinary image URLs properly included
- Terminal test confirms packet structure validity
- Packet validation passes all checks
- Encryption protects sensitive data

**Dependencies**: T6.3.1, T6.2.1
**Prerequisites**: Cloudinary integration configured

### T6.3.4: WhatsApp Business API Integration
**Objective**: Implement WhatsApp notification system for escalation

**Tasks**:
- [ ] Create WhatsApp message formatting function
- [ ] Implement WhatsApp Business API client
- [ ] Add message templating with dynamic content
- [ ] Create message queue for reliable delivery
- [ ] Implement delivery status tracking
- [ ] Add error handling for API failures
- [ ] Create retry mechanism for failed deliveries
- [ ] Test message delivery with sample data
- [ ] Implement rate limiting for API compliance

**Acceptance Criteria**:
- WhatsApp messages formatted correctly with all required information
- API client sends messages reliably
- Delivery status tracked accurately
- Error handling and retry mechanisms functional

**Dependencies**: T6.3.3
**Prerequisites**: WhatsApp Business API credentials

### T6.3.5: Owner Dashboard Integration
**Objective**: Create owner interface for handling escalated orders

**Tasks**:
- [ ] Create dashboard for viewing escalated orders
- [ ] Implement order review and response interface
- [ ] Add price negotiation tools for owner
- [ ] Create order confirmation functionality
- [ ] Add order cancellation options
- [ ] Implement notification system for new escalations
- [ ] Add escalation history and analytics
- [ ] Create mobile-responsive interface for owner
- [ ] Test dashboard functionality with real scenarios

**Acceptance Criteria**:
- Dashboard displays escalated orders clearly
- Owner can review and respond to orders effectively
- Price negotiation tools functional
- All owner actions properly recorded and communicated

**Dependencies**: T6.3.4, T6.2.2
**Prerequisites**: Admin authentication system

---

## Cross-Cutting Concerns

### CC.1: Constitution Check Integration
**Objective**: Ensure all orders pass "Women's Dresses Only" validation

**Tasks**:
- [ ] Integrate constitution check into order creation process
- [ ] Create test for invalid order (men's item) to verify blocking
- [ ] Add constitution validation to checkout form submission
- [ ] Implement constitution validation to order update process
- [ ] Create constitution violation reporting
- [ ] Add constitution validation to order item processing
- [ ] Test constitution check with various non-compliant scenarios
- [ ] Document constitution check bypass prevention

**Acceptance Criteria**:
- Constitution check blocks all non-compliant orders
- Invalid order test confirms blocking functionality
- All constitution violations properly logged
- Bypass prevention mechanisms effective

**Dependencies**: T6.1.5, T6.2.1
**Prerequisites**: Constitution check skill implementation

### CC.2: RTL UI Verification
**Objective**: Ensure all checkout and order UI elements work correctly in RTL languages

**Tasks**:
- [ ] Verify checkout form RTL alignment for Urdu/Arabic/Persian
- [ ] Test input field direction for RTL languages
- [ ] Validate order summary RTL display
- [ ] Check receipt template RTL formatting
- [ ] Verify WhatsApp message RTL text handling
- [ ] Test owner dashboard RTL compatibility
- [ ] Confirm all UI elements render correctly in RTL
- [ ] Test form submission with RTL text
- [ ] Validate error messages RTL display

**Acceptance Criteria**:
- All UI elements properly aligned for RTL languages
- Input fields handle RTL text correctly
- Forms submit and process RTL text properly
- Error messages display correctly in RTL context

**Dependencies**: All UI-related tasks
**Prerequisites**: RTL language support configured

### CC.3: Performance and Security
**Objective**: Ensure system performance and security standards

**Tasks**:
- [ ] Implement order processing performance monitoring
- [ ] Add security validation for all order data
- [ ] Create rate limiting for order creation
- [ ] Implement data encryption for sensitive information
- [ ] Add order validation against fraud patterns
- [ ] Create audit logging for all order operations
- [ ] Test system under load conditions
- [ ] Verify all security measures are functioning

**Acceptance Criteria**:
- Order processing meets performance benchmarks
- Security measures protect all sensitive data
- Rate limiting prevents system abuse
- Audit logs provide complete operational visibility

**Dependencies**: All core functionality
**Prerequisites**: Security framework configured

---

## Testing Strategy

### TS.1: Unit Testing
- Individual service methods tested
- API endpoints validated
- Business logic confirmed

### TS.2: Integration Testing
- End-to-end checkout flow tested
- Order creation and management validated
- Escalation workflow confirmed

### TS.3: User Acceptance Testing
- Mobile checkout flow validated
- RTL language support confirmed
- WhatsApp escalation tested
- Constitution check verified

---

## Success Metrics
- Checkout completion rate > 85%
- Order processing time < 5 seconds
- Bargain detection accuracy > 90%
- WhatsApp notification delivery rate > 98%
- Constitution compliance rate 100%