import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

const About: React.FC = () => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const photos = [
    "/ftcmeeting2.jpg",
    "ftcmathew.jpg",
    "/vexmeeting.jpg",
    "/aboutUsPic4.jpg"
  ];

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX);
    handleSwipe();
  };

  const handleSwipe = () => {
    const swipeThreshold = 50;
    const distance = touchStart - touchEnd;

    if (Math.abs(distance) > swipeThreshold) {
      if (distance > 0) {
        nextPhoto();
      } else {
        prevPhoto();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <ThreeDBackground />
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-500 rounded-full opacity-5"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
              WHO ARE <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">WE</span><span className="text-yellow-400">?</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8" />
            <div className="max-w-5xl mx-auto">
  <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed font-light tracking-wide text-justify">
  Milpitas Xtreme Robotics (MXR) is a student-led organization with a 15-year legacy of excellence in competitive engineering. While we take pride in our decorated history in VEX—including multiple trips to State and World Championships—we are actively evolving, having recently expanded into FTC with sights set on FRC. Beyond the arena, we are dedicated to building the next generation of engineers through outreach, from teaching SPIKE LEGO robotics at John Sinnott Elementary to launching our district-wide M.A.R.S. workshops. Whether we’re building robots for global stages or custom projects like the Homecoming Ferris wheel for our school, MXR remains committed to teamwork, innovation, and community impact.
</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 tracking-tight">OUR GALLERY</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Main Photo Display */}
            <div
              ref={carouselRef}
              className="relative group touch-pan-y select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-4 border border-blue-500/30 hover:border-yellow-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
                <img
                  src={photos[currentPhotoIndex]}
                  alt={`Gallery photo ${currentPhotoIndex + 1}`}
                  className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover rounded-2xl select-none"
                  draggable={false}
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevPhoto}
                  className="absolute left-2 sm:left-8 top-1/2 transform -translate-y-1/2 bg-gray-800/80 backdrop-blur-sm text-white p-3 sm:p-4 rounded-full border border-blue-500/30 hover:border-yellow-400/50 hover:bg-blue-600/50 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300 group"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:text-yellow-400 transition-colors duration-300" />
                </button>
                
                <button
                  onClick={nextPhoto}
                  className="absolute right-2 sm:right-8 top-1/2 transform -translate-y-1/2 bg-gray-800/80 backdrop-blur-sm text-white p-3 sm:p-4 rounded-full border border-blue-500/30 hover:border-yellow-400/50 hover:bg-blue-600/50 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300 group"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:text-yellow-400 transition-colors duration-300" />
                </button>
              </div>
            </div>

            {/* Photo Counter */}
            <div className="text-center mt-8">
              <div className="inline-flex items-center space-x-2">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhotoIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                      index === currentPhotoIndex
                        ? 'bg-yellow-400 shadow-lg shadow-yellow-500/50'
                        : 'bg-gray-600 hover:bg-blue-400'
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-400 mt-4 font-semibold">
                {currentPhotoIndex + 1} of {photos.length}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;