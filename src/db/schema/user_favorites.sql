-- ============================================
-- Al Huda Gallery - User Favorites Table Schema
-- ============================================
-- PostgreSQL schema for user favorites/wishlist functionality
-- ============================================

-- Create the user_favorites table
CREATE TABLE IF NOT EXISTS user_favorites (
    -- Primary key with UUID
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- User identifier (can be phone number, email, or anonymous ID)
    user_id VARCHAR(255) NOT NULL,

    -- Reference to the dress being favorited
    dress_id UUID NOT NULL REFERENCES dresses(id) ON DELETE CASCADE,

    -- Timestamp when item was added to favorites
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Optional metadata about the favorite action
    metadata JSONB
);

-- Create indexes for performance optimization
CREATE INDEX IF NOT EXISTS idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_user_favorites_dress_id ON user_favorites(dress_id);
CREATE INDEX IF NOT EXISTS idx_user_favorites_created_at ON user_favorites(created_at DESC);

-- Create a unique constraint to prevent duplicate favorites
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_favorites_unique ON user_favorites(user_id, dress_id);

-- ============================================
-- Useful Queries for the Application
-- ============================================

-- Query to get all favorites for a specific user
-- SELECT uf.*, d.* FROM user_favorites uf JOIN dresses d ON uf.dress_id = d.id WHERE uf.user_id = $1 ORDER BY uf.created_at DESC;

-- Query to check if a specific dress is in a user's favorites
-- SELECT EXISTS(SELECT 1 FROM user_favorites WHERE user_id = $1 AND dress_id = $2) AS is_favorite;

-- Query to add a favorite (with conflict resolution)
-- INSERT INTO user_favorites (user_id, dress_id, metadata) VALUES ($1, $2, $3) ON CONFLICT (user_id, dress_id) DO NOTHING;

-- Query to remove a favorite
-- DELETE FROM user_favorites WHERE user_id = $1 AND dress_id = $2;

-- Query to count favorites for a specific dress
-- SELECT COUNT(*) FROM user_favorites WHERE dress_id = $1;