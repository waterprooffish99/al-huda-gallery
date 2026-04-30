'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image, { StaticImageData } from 'next/image';
import { useLocale } from '@/contexts/LocaleContext';
import { getOptimizedImage } from '@/lib/cloudinary';

interface ZoomableImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  zoomScale?: number;
  aspectRatio?: '3:4' | '16:9' | '4:5'; // Support different aspect ratios
  isVideo?: boolean; // Flag to indicate if it's a video placeholder
}

const ZoomableImage: React.FC<ZoomableImageProps> = ({
  src,
  alt,
  width = 1080,
  height = 1350,
  className = '',
  zoomScale = 2,
  aspectRatio = '3:4',
  isVideo = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { dir } = useLocale();

  // Handle mouse move to track position for zoom
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPosition({ x, y });
  };

  // Reset position when mouse leaves
  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition({ x: 0, y: 0 });
  };

  // Determine dimensions based on aspect ratio
  const getDimensions = () => {
    switch (aspectRatio) {
      case '16:9':
        return { width: 1080, height: 607.5 };
      case '4:5':
        return { width: 1080, height: 1350 }; // Actually 4:5 would be 1080x1350
      case '3:4':
      default:
        return { width, height };
    }
  };

  const { width: adjustedWidth, height: adjustedHeight } = getDimensions();

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ aspectRatio: aspectRatio === '3:4' ? '3/4' : aspectRatio === '16:9' ? '16/9' : '4/5' }}
    >
      {/* Main Image */}
      <div className="w-full h-full relative">
        {isVideo ? (
          // Video placeholder
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-900 to-emerald-900">
            <div className="text-center">
              <div className="mx-auto mb-4">
                <svg
                  className="w-16 h-16 mx-auto text-white opacity-80"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p className="text-white font-medium">Catwalk Preview</p>
              <p className="text-white text-sm opacity-80">Click to watch</p>
            </div>
          </div>
        ) : (
          <Image
            src={getOptimizedImage(src, 'detail')}
            alt={alt}
            width={adjustedWidth}
            height={adjustedHeight}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            priority={false}
          />
        )}
      </div>

      {/* Zoom Lens Overlay */}
      {isHovered && !isVideo && (
        <div
          className="fixed inset-0 z-50 pointer-events-none"
          style={{
            left: dir === 'rtl' ? 'auto' : '110%',
            right: dir === 'rtl' ? '110%' : 'auto',
            width: '40%',
            height: '60%',
            top: '20%',
          }}
        >
          <div
            className="w-full h-full relative overflow-hidden rounded-lg shadow-2xl border-2 border-white bg-white"
            style={{
              backgroundImage: `url(${getOptimizedImage(src, 'zoom')})`,
              backgroundSize: `${zoomScale * 100}%`,
              backgroundPosition: `${position.x}% ${position.y}%`,
              backgroundRepeat: 'no-repeat',
            }}
          >
            {/* Magnification indicator */}
            <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
              {zoomScale}x
            </div>
          </div>
        </div>
      )}

      {/* Zoom Indicator */}
      {!isVideo && (
        <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Hover to zoom
        </div>
      )}
    </div>
  );
};

export default ZoomableImage;