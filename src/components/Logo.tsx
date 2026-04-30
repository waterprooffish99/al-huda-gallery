/**
 * Logo Component - Al Huda Gallery
 *
 * This component displays the Al Huda Gallery logo.
 * Currently uses a text-based placeholder that matches the brand colors.
 *
 * To replace with actual logo:
 * 1. Add logo file to /public/images/logo.svg (or .png)
 * 2. Update this component to use Next.js Image component
 * 3. Remove the text-based placeholder
 */

import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  // Size configurations
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  return (
    <Link
      href="/"
      className={`flex items-center gap-2 ${className}`}
      aria-label="Al Huda Gallery Home"
    >
      {/* Logo Icon - Placeholder using brand colors */}
      <div className="relative">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-primary-600 to-brand-accent-600 flex items-center justify-center shadow-md">
          <span className="text-white font-bold text-xl">AH</span>
        </div>
      </div>

      {/* Logo Text */}
      <div className="flex flex-col">
        <span className={`font-bold ${sizeClasses[size]} text-brand-primary-700 leading-tight`}>
          Al Huda Gallery
        </span>
        <span className="text-xs text-brand-secondary-600 font-medium">
          Women's Balochi Dresses
        </span>
      </div>
    </Link>
  );
}
