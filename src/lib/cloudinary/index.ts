/**
 * Cloudinary Media Management Utilities
 *
 * Handles image optimization, transformation, and delivery for Al Huda Gallery.
 * Implements photography standards with automatic format and quality optimization.
 * Designed for server-side rendering with client-side fallback.
 */

// Define image transformation types for different photography standards
export type ImageTransformationType = 'portrait' | 'landscape' | 'thumbnail' | 'detail' | 'zoom';

// Define the transformation options for different image types
interface TransformationOptions {
  width: number;
  height: number;
  crop: 'fill' | 'fit' | 'crop' | 'thumb';
  gravity?: string;
}

// Get transformation options based on image type
function getTransformationOptions(type: ImageTransformationType): TransformationOptions {
  switch (type) {
    case 'portrait':
      // 1080x1350 for portrait photography (3:4 ratio)
      return {
        width: 1080,
        height: 1350,
        crop: 'fill',
        gravity: 'face:center' // Focus on faces if detected
      };

    case 'landscape':
      // 1920x1080 for landscape photography (16:9 ratio)
      return {
        width: 1920,
        height: 1080,
        crop: 'fill',
        gravity: 'center'
      };

    case 'thumbnail':
      // Smaller optimized version for thumbnails
      return {
        width: 300,
        height: 400,
        crop: 'fill',
        gravity: 'face:center'
      };

    case 'detail':
      // High resolution for detailed product shots
      return {
        width: 1920,
        height: 2400,
        crop: 'fill',
        gravity: 'face:center'
      };

    case 'zoom':
      // Ultra high resolution for zoomed-in details
      return {
        width: 3840,
        height: 4800,
        crop: 'fill',
        gravity: 'face:center'
      };

    default:
      // Default to portrait if type is unknown
      return {
        width: 1080,
        height: 1350,
        crop: 'fill',
        gravity: 'face:center'
      };
  }
}

/**
 * Generate an optimized image URL with Cloudinary transformations
 * This function creates the transformation URL string without using the Cloudinary SDK
 * to avoid client-side dependencies.
 *
 * @param imageUrl - Original image URL or public ID
 * @param type - Type of transformation to apply (portrait, landscape, etc.)
 * @returns Optimized Cloudinary URL with transformations applied
 */
export function getOptimizedImage(imageUrl: string, type: ImageTransformationType): string {
  try {
    const options = getTransformationOptions(type);

    // Check if it's already a Cloudinary URL
    if (imageUrl.includes('res.cloudinary.com')) {
      // If it's already a Cloudinary URL, append the transformations
      const url = new URL(imageUrl);
      const pathname = url.pathname;

      // Extract the public ID from the pathname
      const parts = pathname.split('/');
      const publicIdWithExtension = parts.pop();
      const folderPath = parts.slice(3).join('/'); // Skip /image/upload/

      // Construct the new URL with transformations
      const cloudName = process.env.CLOUDINARY_CLOUD_NAME || 'demo';
      const transformationStr = `c_${options.crop},w_${options.width},h_${options.height},g_${options.gravity},q_auto,f_auto`;

      let newPath;
      if (folderPath) {
        newPath = `/image/upload/${transformationStr}/${folderPath}/${publicIdWithExtension}`;
      } else {
        newPath = `/image/upload/${transformationStr}/${publicIdWithExtension}`;
      }

      url.pathname = newPath;
      return url.toString();
    } else {
      // If it's a local path or other URL, construct a Cloudinary URL
      const cloudName = process.env.CLOUDINARY_CLOUD_NAME || 'demo';
      const publicId = imageUrl.replace(/^\//, ''); // Remove leading slash

      const transformationStr = `c_${options.crop},w_${options.width},h_${options.height},g_${options.gravity},q_auto,f_auto`;

      return `https://res.cloudinary.com/${cloudName}/image/upload/${transformationStr}/${publicId}`;
    }
  } catch (error) {
    console.error('Error generating optimized image URL:', error);
    // Return original URL as fallback
    return imageUrl;
  }
}

/**
 * Batch optimize multiple images
 *
 * @param imageUrls - Array of image URLs to optimize
 * @param type - Type of transformation to apply
 * @returns Array of optimized image URLs
 */
export function getOptimizedImages(imageUrls: string[], type: ImageTransformationType): string[] {
  return imageUrls.map(url => getOptimizedImage(url, type));
}

/**
 * Generate a placeholder image URL for loading states
 *
 * @param type - Type of placeholder to generate
 * @returns Placeholder image URL
 */
export function getPlaceholderImage(type: ImageTransformationType): string {
  const options = getTransformationOptions(type);

  // Generate a colored placeholder with dimensions
  return `https://placehold.co/${options.width}x${options.height}/f3f4f6/6b7280?text=Loading...`;
}

/**
 * Validate if an image URL is properly formatted
 *
 * @param imageUrl - Image URL to validate
 * @returns True if valid, false otherwise
 */
export function isValidImageUrl(imageUrl: string): boolean {
  try {
    new URL(imageUrl);
    return true;
  } catch {
    // If it's not a full URL, it might be a local path or Cloudinary public ID
    return imageUrl.length > 0 && !imageUrl.includes('..');
  }
}