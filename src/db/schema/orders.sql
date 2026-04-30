-- ============================================
-- Al Huda Gallery - Orders Table Schema
-- ============================================
-- PostgreSQL schema for order management and persistence
-- ============================================

-- Extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create the orders table
CREATE TABLE IF NOT EXISTS orders (
  -- Primary key with UUID
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Customer information
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL, -- For WhatsApp integration
  customer_email VARCHAR(255),
  customer_language VARCHAR(2) DEFAULT 'en', -- For receipt localization

  -- Shipping address stored as JSONB
  shipping_address JSONB NOT NULL, -- {street, city, province, postal_code, country}

  -- Order items stored as JSONB array
  order_items JSONB NOT NULL, -- Array of order_item objects with dress details

  -- Pricing information
  subtotal DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  total_price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'PKR',
  discount_amount DECIMAL(10,2) DEFAULT 0,
  discount_notes TEXT,

  -- Status tracking
  status VARCHAR(20) DEFAULT 'pending', -- pending, bargaining, confirmed, processing, shipped, delivered, cancelled
  payment_method VARCHAR(50),
  payment_status VARCHAR(20) DEFAULT 'pending',

  -- Constitution and escalation flags
  constitution_validated BOOLEAN DEFAULT FALSE,
  escalation_requested BOOLEAN DEFAULT FALSE,
  escalation_timestamp TIMESTAMP WITH TIME ZONE,

  -- Additional information
  notes TEXT,
  metadata JSONB, -- Additional order metadata

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create the order_items table
CREATE TABLE IF NOT EXISTS order_items (
  -- Primary key with UUID
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Foreign key to orders table
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,

  -- Foreign key to dresses table
  dress_id UUID REFERENCES dresses(id) ON DELETE RESTRICT,

  -- Quantity and pricing
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL, -- Price at time of order
  total_price DECIMAL(10,2) NOT NULL, -- unit_price * quantity

  -- Dress snapshot at time of order
  dress_snapshot JSONB NOT NULL, -- Snapshot of dress details at time of order

  -- Item status
  status VARCHAR(20) DEFAULT 'pending', -- pending, confirmed, shipped, delivered, returned

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance optimization
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_constitution_validated ON orders(constitution_validated);
CREATE INDEX IF NOT EXISTS idx_orders_escalation_requested ON orders(escalation_requested);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_dress_id ON order_items(dress_id);

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_orders_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at for orders
CREATE TRIGGER update_orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION update_orders_updated_at_column();

-- Trigger to automatically update updated_at for order_items
CREATE TRIGGER update_order_items_updated_at
    BEFORE UPDATE ON order_items
    FOR EACH ROW
    EXECUTE FUNCTION update_orders_updated_at_column();

-- ============================================
-- Sample Data Insertion (for initial setup)
-- ============================================

-- Example of how to insert an order
/*
INSERT INTO orders (
  customer_name,
  customer_phone,
  customer_email,
  shipping_address,
  order_items,
  subtotal,
  tax_amount,
  shipping_cost,
  total_price,
  status,
  constitution_validated
) VALUES (
  'John Doe',
  '+923001234567',
  'john@example.com',
  '{"street": "123 Main St", "city": "Karachi", "province": "Sindh", "postal_code": "75500", "country": "Pakistan"}',
  '[{"dress_id": "some-uuid", "quantity": 1, "unit_price": 15000, "title": "Traditional Bridal Dress"}]',
  15000,
  750,
  500,
  16250,
  'pending',
  TRUE
);
*/

-- ============================================
-- Useful Queries for the Application
-- ============================================

-- Query to get all pending orders
-- SELECT * FROM orders WHERE status = 'pending' ORDER BY created_at DESC;

-- Query to get orders by customer phone
-- SELECT * FROM orders WHERE customer_phone = $1 ORDER BY created_at DESC;

-- Query to get orders needing escalation
-- SELECT * FROM orders WHERE escalation_requested = TRUE AND status = 'bargaining' ORDER BY escalation_timestamp DESC;