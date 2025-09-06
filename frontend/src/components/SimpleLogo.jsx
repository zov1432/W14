import React from 'react';
import CustomLogo from './CustomLogo';

const SimpleLogo = ({ size = 24, className = "" }) => {
  return (
    <div
      className={`${className} flex items-center justify-center cursor-pointer select-none transition-all duration-200 hover:scale-105`}
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        WebkitTapHighlightColor: 'transparent',
      }}
      title="Logo"
    >
      <CustomLogo 
        size={size} 
        className={`transition-all duration-200`} 
      />
    </div>
  );
};

export default SimpleLogo;