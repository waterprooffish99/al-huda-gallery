-- ============================================
-- Al Huda Gallery - Dresses Table Schema
-- ============================================
-- PostgreSQL schema for the Hybrid Data Model
-- Based on the dress entity with multilingual support
-- ============================================

-- Extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum for dress categories
CREATE TYPE dress_category AS ENUM (
    'casual',
    'festive',
    'bridal',
    'traditional',
    'modern'
);

-- Create enum for dress status
CREATE TYPE dress_status AS ENUM (
    'active',
    'archived'
);

-- Create enum for dress colors
CREATE TYPE dress_color AS ENUM (
    'burgundy',
    'emerald',
    'amber',
    'white',
    'black',
    'navy',
    'gold'
);

-- Create the dresses table
CREATE TABLE IF NOT EXISTS dresses (
    -- Primary key with UUID
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Multilingual title stored as JSONB
    title JSONB NOT NULL,

    -- Multilingual description stored as JSONB (optional)
    description JSONB,

    -- Category enum
    category dress_category NOT NULL,

    -- Array of colors (using the enum type)
    colors dress_color[] NOT NULL,

    -- Array of image URLs
    images TEXT[] NOT NULL,

    -- Status enum (active/archived)
    status dress_status NOT NULL DEFAULT 'active',

    -- Demand score (1-10)
    demand_score INTEGER NOT NULL DEFAULT 1 CHECK (demand_score >= 1 AND demand_score <= 10),

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance optimization
CREATE INDEX IF NOT EXISTS idx_dresses_category ON dresses(category);
CREATE INDEX IF NOT EXISTS idx_dresses_status ON dresses(status);
CREATE INDEX IF NOT EXISTS idx_dresses_demand_score ON dresses(demand_score DESC);
CREATE INDEX IF NOT EXISTS idx_dresses_created_at ON dresses(created_at DESC);

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_dresses_updated_at
    BEFORE UPDATE ON dresses
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- Sample Data Insertion (for initial setup)
-- ============================================

-- Insert sample dress records with multilingual support
INSERT INTO dresses (title, description, category, colors, images, demand_score) VALUES
(
    '{"en": "Traditional Embroidered Dress", "ur": "روایتی کڑھائی والا لباس", "ar": "فستان مطرز تقليدي", "fa": "لباس سنتی گلدوزی شده"}',
    '{"en": "Handcrafted traditional Balochi dress with intricate embroidery", "ur": "پیچیدہ کڑھائی کے ساتھ ہاتھ سے تیار کردہ روایتی بلوچی لباس", "ar": "فستان بلوشي تقليدي مصنوع يدويًا مع تطريز معقد", "fa": "لباس سنتی بلوچی دست‌ساز با گلدوزی پیچیده"}',
    'traditional',
    ARRAY['burgundy', 'gold']::dress_color[],
    ARRAY['/images/dresses/dress-001.jpg', '/images/dresses/dress-001-back.jpg'],
    9
),
(
    '{"en": "Festive Balochi Dress", "ur": "تہوار کا بلوچی لباس", "ar": "فستان بلوشي احتفالي", "fa": "لباس بلوچی جشن"}',
    '{"en": "Vibrant festive dress perfect for special occasions", "ur": "خاص مواقع کے لیے بہترین متحرک تہوار کا لباس", "ar": "فستان احتفالي نابض بالحياء مثالي للمناسبات الخاصة", "fa": "لباس جشن پر جنب و جوش مناسب برای مناسبت‌های خاص"}',
    'festive',
    ARRAY['emerald', 'amber']::dress_color[],
    ARRAY['/images/dresses/dress-002.jpg', '/images/dresses/dress-002-alt.jpg'],
    7
),
(
    '{"en": "Bridal Collection Dress", "ur": "دلہن کا لباس", "ar": "فستان مجموعة العروس", "fa": "مجموعه عروس"}',
    '{"en": "Elegant bridal dress with golden accents", "ur": "سنہری لہجے کے ساتھ خوبصورت دلہن کا لباس", "ar": "فستان زفاف أنيق مع لمسات ذهبية", "fa": "لباس عروس زیبا با لمسات طلایی"}',
    'bridal',
    ARRAY['white', 'gold']::dress_color[],
    ARRAY['/images/dresses/dress-003.jpg', '/images/dresses/dress-003-detail.jpg'],
    10
),
(
    '{"en": "Casual Everyday Dress", "ur": "روزمرہ کا لباس", "ar": "فستان يومي غير رسمي", "fa": "لباس روزمره معمولی"}',
    '{"en": "Comfortable casual dress for everyday wear", "ur": "روزمرہ پہننے کے لیے آرام دہ آرام دہ لباس", "ar": "فستان غير رسمي مريح للارتداء اليومي", "fa": "لباس معمولی راحت برای پوشیدن روزانه"}',
    'casual',
    ARRAY['navy', 'white']::dress_color[],
    ARRAY['/images/dresses/dress-004.jpg', '/images/dresses/dress-004-alt.jpg'],
    5
),
(
    '{"en": "Modern Balochi Style", "ur": "جدید بلوچی انداز", "ar": "أسلوب بلوشي حديث", "fa": "سبک مدرن بلوچی"}',
    '{"en": "Contemporary design with traditional Balochi elements", "ur": "روایتی بلوچی عناصر کے ساتھ عصری ڈیزائن", "ar": "تصميم معاصر مع عناصر بلوشية تقليدية", "fa": "طراحی معاصر با عناصر سنتی بلوچی"}',
    'modern',
    ARRAY['black', 'amber']::dress_color[],
    ARRAY['/images/dresses/dress-005.jpg', '/images/dresses/dress-005-back.jpg'],
    6
),
(
    '{"en": "Traditional Festive Dress", "ur": "روایتی تہوار کا لباس", "ar": "فستان احتفالي تقليدي", "fa": "لباس جشن سنتی"}',
    '{"en": "Classic festive dress with rich colors", "ur": "بھرپور رنگوں کے ساتھ کلاسک تہوار کا لباس", "ar": "فستان احتفالي كلاسيكي بألوان غنية", "fa": "لباس جشن کلاسیک با رنگ‌های غنی"}',
    'festive',
    ARRAY['burgundy', 'emerald']::dress_color[],
    ARRAY['/images/dresses/dress-006.jpg', '/images/dresses/dress-006-alt.jpg'],
    8
);

-- ============================================
-- Useful Queries for the Application
-- ============================================

-- Query to get all active dresses ordered by demand score
-- SELECT * FROM dresses WHERE status = 'active' ORDER BY demand_score DESC, created_at DESC;

-- Query to get dresses by category
-- SELECT * FROM dresses WHERE category = 'bridal' AND status = 'active' ORDER BY demand_score DESC;

-- Query to get dresses by color
-- SELECT * FROM dresses WHERE 'gold' = ANY(colors) AND status = 'active' ORDER BY demand_score DESC;