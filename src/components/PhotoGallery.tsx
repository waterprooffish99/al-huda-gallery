'use client';

import React, { useState, useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/i18n';
import { Locale } from '@/types/dress';
import ZoomableImage from './ZoomableImage';

interface PhotoGalleryProps {
  images: string[];
  videoUrl?: string;
  dressName: string;
  locale: Locale;
  className?: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  images,
  videoUrl,
  dressName,
  locale,
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { dir } = useLocale();
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  useEffect(() => {
    // Combine images with video placeholder if available
    const allItems = [...images];
    if (videoUrl) {
      // Add video placeholder at the beginning or end based on preference
      allItems.unshift(videoUrl); // Adding as first item with special handling
    }
    setGalleryImages(allItems);
  }, [images, videoUrl]);

  const goToPrevious = () => {
    setCurrentIndex(prev =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex(prev =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  const isVideoAtIndex = (index: number) => {
    // If videoUrl exists and it's the first item, it's at index 0
    return videoUrl && index === 0;
  };

  const currentImage = galleryImages[currentIndex];

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Main Display Area */}
      <div className="relative aspect-[3/4] mb-4">
        {isVideoAtIndex(currentIndex) ? (
          // Video placeholder
          <div
            className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-900 to-emerald-900 cursor-pointer"
            onClick={() => setIsVideoPlaying(true)}
          >
            <div className="text-center">
              <div className="mx-auto mb-4">
                <svg
                  className="w-24 h-24 mx-auto text-white opacity-80"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p className="text-white font-bold text-xl">{t('videoPreview', locale)}</p>
              <p className="text-white text-sm opacity-80 mt-2">{t('clickToWatch', locale)}</p>
            </div>
          </div>
        ) : (
          // Zoomable image
          <ZoomableImage
            src={currentImage}
            alt={`${dressName} - ${currentIndex + 1}`}
            aspectRatio="3:4"
            className="w-full h-full object-cover rounded-lg"
          />
        )}

        {/* Navigation Arrows */}
        {galleryImages.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className={`absolute top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity ${
                dir === 'rtl' ? 'left-4' : 'right-4'
              }`}
              aria-label={t('previous', locale)}
            >
              {dir === 'rtl' ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              )}
            </button>

            <button
              onClick={goToNext}
              className={`absolute top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity ${
                dir === 'rtl' ? 'right-4' : 'left-4'
              }`}
              aria-label={t('next', locale)}
            >
              {dir === 'rtl' ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </>
        )}

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
          {currentIndex + 1} / {galleryImages.length}
        </div>
      </div>

      {/* Thumbnails */}
      {galleryImages.length > 1 && (
        <div className="flex overflow-x-auto space-x-2 pb-2">
          {galleryImages.map((img, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                currentIndex === index ? 'border-amber-600 ring-2 ring-amber-300' : 'border-transparent'
              }`}
              aria-label={`${t('image', locale)} ${index + 1}`}
            >
              {isVideoAtIndex(index) ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-800 to-emerald-800">
                  <svg
                    className="w-8 h-8 text-white opacity-80"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              ) : (
                <img
                  src={img}
                  alt={`${dressName} thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;