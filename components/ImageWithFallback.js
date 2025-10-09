'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ImageWithFallback({ 
  src, 
  alt, 
  fallbackIcon = '🏥', 
  fallbackBg = 'bg-green-100',
  fallbackTextColor = 'text-green-600',
  className = '',
  fill = false,
  width,
  height,
  ...props 
}) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className={`${fill ? 'absolute inset-0' : ''} flex items-center justify-center ${className}`}>
        <div className={`w-16 h-16 ${fallbackBg} rounded-full flex items-center justify-center`}>
          <span className={`${fallbackTextColor} text-2xl`}>{fallbackIcon}</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      onError={() => setImageError(true)}
      {...props}
    />
  );
}
