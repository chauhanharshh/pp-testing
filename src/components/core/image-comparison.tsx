'use client';

import React, { createContext, useContext, useState, useRef } from 'react';

const ImageComparisonContext = createContext<any>(null);

export function ImageComparison({ children, className = '', style = {}, enableHover = false }: any) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let position = ((clientX - rect.left) / rect.width) * 100;
    position = Math.max(0, Math.min(100, position));
    setSliderPosition(position);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging || enableHover) {
      handleMove(e.clientX);
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (isDragging || enableHover) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <ImageComparisonContext.Provider value={{ sliderPosition }}>
      <div 
        ref={containerRef}
        className={className}
        style={{ position: 'relative', overflow: 'hidden', userSelect: 'none', touchAction: 'pan-y', ...style }}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {children}
      </div>
    </ImageComparisonContext.Provider>
  );
}

export function ImageComparisonImage({ src, alt, position }: any) {
  const { sliderPosition } = useContext(ImageComparisonContext);

  if (position === 'right') {
    return (
      <img 
        src={src} 
        alt={alt || "Promo Partners Project Visual Comparison - After"} 
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', top: 0, left: 0 }} 
        draggable={false}
      />
    );
  }

  // left image sits on top and is clipped
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
      zIndex: 1
    }}>
      <img 
        src={src} 
        alt={alt || "Promo Partners Project Visual Comparison - Before"} 
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
        draggable={false}
      />
    </div>
  );
}

export function ImageComparisonSlider({ className = '', style = {} }: any) {
  const { sliderPosition } = useContext(ImageComparisonContext);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: `${sliderPosition}%`,
        width: '2px',
        backgroundColor: '#fff',
        transform: 'translateX(-50%)',
        zIndex: 2,
        cursor: 'ew-resize',
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style
      }}
      className={className}
    >
      <div style={{
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        color: '#000'
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 18L2 12l6-6M16 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}
