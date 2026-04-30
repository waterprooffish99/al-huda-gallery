'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface FavoritesContextType {
  favoriteDressIds: Set<string>;
  addFavorite: (dressId: string) => void;
  removeFavorite: (dressId: string) => void;
  isFavorite: (dressId: string) => boolean;
  toggleFavorite: (dressId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favoriteDressIds, setFavoriteDressIds] = useState<Set<string>>(new Set());

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('alhuda-favorites');
    if (savedFavorites) {
      try {
        const favoriteArray = JSON.parse(savedFavorites);
        setFavoriteDressIds(new Set(favoriteArray));
      } catch (error) {
        console.error('Error parsing favorites from localStorage:', error);
        setFavoriteDressIds(new Set());
      }
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    const favoriteArray = Array.from(favoriteDressIds);
    localStorage.setItem('alhuda-favorites', JSON.stringify(favoriteArray));
  }, [favoriteDressIds]);

  const addFavorite = (dressId: string) => {
    setFavoriteDressIds(prev => {
      const newSet = new Set(prev);
      newSet.add(dressId);
      return newSet;
    });
  };

  const removeFavorite = (dressId: string) => {
    setFavoriteDressIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(dressId);
      return newSet;
    });
  };

  const isFavorite = (dressId: string): boolean => {
    return favoriteDressIds.has(dressId);
  };

  const toggleFavorite = (dressId: string) => {
    if (isFavorite(dressId)) {
      removeFavorite(dressId);
    } else {
      addFavorite(dressId);
    }
  };

  const value: FavoritesContextType = {
    favoriteDressIds,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};