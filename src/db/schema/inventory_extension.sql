-- ============================================
-- Al Huda Gallery - Inventory Extension Schema
-- ============================================
-- Additional fields for inventory management and status tracking
-- ============================================

-- Add quantity column to existing dresses table
ALTER TABLE dresses ADD COLUMN IF NOT EXISTS quantity INTEGER DEFAULT 10;

-- Add inventory_status column to existing dresses table
ALTER TABLE dresses ADD COLUMN IF NOT EXISTS inventory_status VARCHAR(20) DEFAULT 'in_stock';

-- Update existing records to have proper quantity and inventory status
UPDATE dresses SET quantity = 5, inventory_status = 'in_stock' WHERE quantity IS NULL OR inventory_status IS NULL;

-- Create index for inventory status for faster queries
CREATE INDEX IF NOT EXISTS idx_dresses_inventory_status ON dresses(inventory_status);

-- Create index for quantity for faster queries
CREATE INDEX IF NOT EXISTS idx_dresses_quantity ON dresses(quantity);

-- Update the status enum to include out_of_stock
-- Since enums can't be altered directly, we'll create a new enum type
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'dress_status_extended') THEN
        CREATE TYPE dress_status_extended AS ENUM ('active', 'archived', 'out_of_stock');
    END IF;
END
$$;

-- Add a new inventory_status column with the extended enum
ALTER TABLE dresses ADD COLUMN IF NOT EXISTS inventory_status_extended dress_status_extended DEFAULT 'active';

-- Update existing records to use the new extended status
UPDATE dresses SET inventory_status_extended = 'active' WHERE inventory_status_extended IS NULL;

-- Create function to check if item is available
CREATE OR REPLACE FUNCTION is_item_available(dress_id_param UUID)
RETURNS BOOLEAN AS $$
DECLARE
    available_count INTEGER;
    current_status TEXT;
BEGIN
    SELECT quantity, inventory_status INTO available_count, current_status
    FROM dresses
    WHERE id = dress_id_param;

    RETURN (available_count > 0 AND current_status != 'out_of_stock');
END;
$$ LANGUAGE plpgsql;

-- Create function to get similar items based on category and colors
CREATE OR REPLACE FUNCTION get_similar_items(
    target_category TEXT,
    target_colors TEXT[],
    exclude_id UUID,
    limit_count INTEGER DEFAULT 3
) RETURNS TABLE (
    id UUID,
    title JSONB,
    category TEXT,
    colors TEXT[],
    images TEXT[],
    demand_score INTEGER,
    similarity_score NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        d.id,
        d.title,
        d.category,
        ARRAY(SELECT UNNEST(d.colors::TEXT[])) AS colors,
        d.images,
        d.demand_score,
        -- Calculate similarity score: 1.0 for same category, 0.5 for matching colors
        CASE
            WHEN d.category = target_category THEN
                1.0 + (ARRAY_LENGTH(ARRAY(SELECT UNNEST(target_colors) INTERSECT SELECT UNNEST(d.colors::TEXT[])), 1) * 0.5)
            ELSE
                (ARRAY_LENGTH(ARRAY(SELECT UNNEST(target_colors) INTERSECT SELECT UNNEST(d.colors::TEXT[])), 1) * 0.5)
        END AS similarity_score
    FROM dresses d
    WHERE
        d.id != exclude_id
        AND d.status = 'active'
        AND d.quantity > 0
        AND d.inventory_status != 'out_of_stock'
        AND d.demand_score > 8  -- Only recommend high-demand items
    ORDER BY similarity_score DESC, d.demand_score DESC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;

-- Create function to get trending items
CREATE OR REPLACE FUNCTION get_trending_items(limit_count INTEGER DEFAULT 3)
RETURNS TABLE (
    id UUID,
    title JSONB,
    category TEXT,
    colors TEXT[],
    images TEXT[],
    demand_score INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        d.id,
        d.title,
        d.category,
        ARRAY(SELECT UNNEST(d.colors::TEXT[])) AS colors,
        d.images,
        d.demand_score
    FROM dresses d
    WHERE
        d.status = 'active'
        AND d.quantity > 0
        AND d.inventory_status != 'out_of_stock'
        AND d.demand_score > 8
    ORDER BY d.demand_score DESC, d.created_at DESC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;