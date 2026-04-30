'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { useLocale } from '@/contexts/LocaleContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { t } from '@/lib/i18n';

interface FavoriteButtonProps {
  dressId: string;
  userId?: string;
  className?: string;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  dressId,
  userId = 'anonymous-user',
  className = ''
}) => {
  const { isFavorite, toggleFavorite: toggleFavoriteContext } = useFavorites();
  const [isLoading, setIsLoading] = useState(false);
  const { locale } = useLocale();

  // Check favorite status when component mounts
  useEffect(() => {
    const checkFavoriteStatus = async () => {
      try {
        const response = await fetch(`/api/favorites/check?user_id=${userId}&dress_id=${dressId}`);
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.is_favorite) {
            // Add to context if not already there
            if (!isFavorite(dressId)) {
              toggleFavoriteContext(dressId);
            }
          }
        }
      } catch (error) {
        console.error('Error checking favorite status:', error);
      }
    };

    checkFavoriteStatus();
  }, [dressId, userId, isFavorite, toggleFavoriteContext]);

  const handleToggleFavorite = useCallback(async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      if (isFavorite(dressId)) {
        // Remove from favorites
        const response = await fetch('/api/favorites/remove', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ user_id: userId, dress_id: dressId }),
        });

        if (response.ok) {
          toggleFavoriteContext(dressId);
          showToast(t('removedFromWishlist', locale));
        }
      } else {
        // Add to favorites
        const response = await fetch('/api/favorites/add', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ user_id: userId, dress_id: dressId }),
        });

        if (response.ok) {
          toggleFavoriteContext(dressId);
          showToast(t('addedToWishlist', locale));
        }
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      showToast(t('errorUpdatingFavorite', locale) || 'Error updating favorite status');
    } finally {
      setIsLoading(false);
    }
  }, [dressId, userId, isLoading, isFavorite, toggleFavoriteContext, locale]);

  const showToast = (message: string) => {
    // Remove any existing toasts
    const existingToasts = document.querySelectorAll('.alhuda-toast');
    existingToasts.forEach(toast => toast.remove());

    // Create and show toast notification
    const toast = document.createElement('div');
    toast.className = `alhuda-toast fixed bottom-4 z-50 transition-all duration-300 ease-in-out bg-gradient-to-r from-amber-600 to-emerald-700 text-white font-medium rounded-lg shadow-lg px-6 py-3 ${
      locale === 'ur' || locale === 'ar' ? 'right-4 left-auto' : 'right-4' // RTL positioning
    }`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Auto-remove after 3 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  };

  return (
    <button
      onClick={handleToggleFavorite}
      disabled={isLoading}
      className={`
        relative flex items-center justify-center w-12 h-12 rounded-full
        transition-all duration-300 ease-in-out transform hover:scale-110
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500
        ${className}
        ${isFavorite(dressId)
          ? 'text-rose-500 bg-rose-50 hover:bg-rose-100'
          : 'text-gray-400 hover:text-rose-500 bg-white/80 hover:bg-white'
        }
        shadow-md hover:shadow-lg
      `}
      aria-label={isFavorite(dressId) ? t('removeFromWishlist', locale) : t('addToWishlist', locale)}
    >
      {/* Pulse animation effect */}
      {isFavorite(dressId) && (
        <span
          className="absolute inset-0 rounded-full bg-rose-400 opacity-75 animate-ping"
          style={{ animationDuration: '1.5s' }}
        ></span>
      )}

      <span className="relative z-10">
        {isFavorite(dressId) ? (
          <HeartIconSolid className="w-6 h-6" />
        ) : (
          <HeartIcon className="w-6 h-6" />
        )}
      </span>
    </button>
  );
};

export default FavoriteButton;