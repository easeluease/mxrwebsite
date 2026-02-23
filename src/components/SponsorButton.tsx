import React, { useState } from 'react';
import { Heart } from 'lucide-react';

interface SponsorButtonProps {
  setActiveTab: (tab: string) => void;
}

const SponsorButton: React.FC<SponsorButtonProps> = ({ setActiveTab }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <button
        onClick={() => setActiveTab('contact')}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white px-4 py-3 sm:px-6 sm:py-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center space-x-2 sm:space-x-3 font-bold uppercase tracking-wide"
      >
        <img 
          src="/image.png" 
          alt="MHS Robotics Logo" 
          className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg group-hover:rotate-12 transition-transform duration-300"
        />
        <span className="text-sm sm:text-lg">Sponsor Us!</span>
        <Heart className="h-5 w-5 sm:h-6 sm:w-6 group-hover:text-red-300 transition-colors duration-300" />
      </button>
      
      {/* Tooltip on hover */}
      {isHovered && (
        <div className="absolute bottom-full right-0 mb-2 bg-gray-900 text-white px-3 py-2 sm:px-4 rounded-lg shadow-lg whitespace-nowrap animate-fade-in hidden sm:block">
          <div className="text-sm font-semibold">Click to contact us!</div>
          {/* Arrow pointing down */}
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  );
};

export default SponsorButton;