
import React, { useState } from 'react';

interface ComparisonSliderProps {
  before: string;
  after: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - container.left) / container.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      className="relative w-full aspect-video md:aspect-auto md:h-[500px] overflow-hidden rounded-2xl shadow-2xl cursor-col-resize select-none border-4 border-white"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* After Image (Background) */}
      <img 
        src={after} 
        alt="After transformation" 
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      
      {/* Before Image (Foreground, Clipped) */}
      <div 
        className="absolute top-0 left-0 h-full overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img 
          src={before} 
          alt="Original property" 
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{ width: `calc(100% * 100 / ${sliderPos})`, maxWidth: 'none' }}
        />
      </div>

      {/* Slider Divider */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-emerald-600 rounded-full"></div>
            <div className="w-1 h-3 bg-emerald-600 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm pointer-events-none uppercase tracking-tighter">
        Original
      </div>
      <div className="absolute bottom-4 right-4 bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded shadow-lg pointer-events-none uppercase tracking-tighter">
        Visualized
      </div>
    </div>
  );
};

export default ComparisonSlider;
