'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { t } from '@/lib/i18n';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Dress } from '@/types/dress';

interface SearchBarProps {
  className?: string;
}

interface SearchSuggestion {
  id: string;
  text: string;
  type: 'suggestion' | 'recent' | 'trending';
}

const SearchBar: React.FC<SearchBarProps> = ({ className = '' }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const { locale, dir } = useLocale();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Debounced search function
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (query.trim().length > 0) {
      setLoading(true);

      timeoutId = setTimeout(async () => {
        try {
          const response = await fetch(`/api/search/suggest?query=${encodeURIComponent(query)}&limit=5`);
          const data = await response.json();

          if (data.success && data.suggestions) {
            const formattedSuggestions = data.suggestions.map((suggestion: string, index: number) => ({
              id: `suggestion-${index}`,
              text: suggestion,
              type: 'suggestion' as const
            }));
            setSuggestions(formattedSuggestions);
          } else {
            setSuggestions([]);
          }
        } catch (error) {
          console.error('Error fetching suggestions:', error);
          setSuggestions([]);
        } finally {
          setLoading(false);
        }
      }, 300); // Debounce for 300ms
    } else {
      setSuggestions([]);
    }

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSearch = (searchQuery: string = query) => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
      setQuery('');
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current && !inputRef.current.contains(event.target as Node) &&
        suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // RTL-aware positioning classes
  const rtlClasses = dir === 'rtl'
    ? 'right-0 left-auto origin-top-right'
    : 'left-0 right-auto origin-top-left';

  return (
    <div className={`relative w-full max-w-md ${className}`}>
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim()) {
              setShowSuggestions(true);
            } else {
              setShowSuggestions(false);
            }
          }}
          onFocus={() => query.trim() && setShowSuggestions(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSearch();
            } else if (e.key === 'Escape') {
              setShowSuggestions(false);
            }
          }}
          placeholder={t('searchPlaceholder', locale)}
          className={`
            w-full ps-10 pe-10 p-3 text-sm text-gray-900 border border-gray-300 rounded-lg
            bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500
            transition-all duration-200 ease-in-out
            ${dir === 'rtl' ? 'pr-10 pl-10 text-right' : 'pl-10 pr-10 text-left'}
          `}
          aria-label={t('searchLabel', locale)}
        />

        {query && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 end-0 flex items-center pe-3 text-gray-400 hover:text-gray-600"
            aria-label={t('clearSearch', locale)}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (suggestions.length > 0 || loading) && (
        <div
          ref={suggestionsRef}
          className={`
            absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg
            border border-gray-200 max-h-60 overflow-y-auto
            transition-opacity duration-200 ease-in-out
            ${rtlClasses}
          `}
        >
          {loading ? (
            <div className="px-4 py-3 text-sm text-gray-500">
              {t('searching', locale)}
            </div>
          ) : (
            <ul className="py-2">
              {suggestions.map((suggestion) => (
                <li key={suggestion.id}>
                  <button
                    onClick={() => handleSuggestionClick(suggestion.text)}
                    className={`
                      w-full px-4 py-2 text-sm text-left hover:bg-amber-50
                      hover:text-amber-700 transition-colors duration-150
                      ${dir === 'rtl' ? 'text-right' : 'text-left'}
                    `}
                  >
                    {suggestion.text}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;