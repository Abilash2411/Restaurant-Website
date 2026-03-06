import React from 'react';

const LoadingSpinner = ({ size = 'md', fullScreen = false }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className={`${sizes[size]} border-2 border-gold/20 border-t-gold rounded-full animate-spin`} />
          <div className="font-display text-lg text-cream/30 italic">Loading…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-20">
      <div className={`${sizes[size]} border-2 border-gold/20 border-t-gold rounded-full animate-spin`} />
    </div>
  );
};

export default LoadingSpinner;
