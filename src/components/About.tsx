import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const About: React.FC = () => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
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
            <h1 className="text-6xl font-black text-white mb-6 tracking-tight">
              WHO ARE <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">WE</span><span className="text-yellow-400">?</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8" />
            <div className="max-w-5xl mx-auto">
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed mb-6 font-light tracking-wide">
                We are a robotics club that competes in VEX and FTC. Around 15 years old now, our club takes pride in teamwork and problem-solving. We have competed in VEX for over 5 years and have made it to states and worlds. We recently expanded to FTC and included many new members. We are looking to expand to FRC in the future.
              </p>
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed font-light tracking-wide">
                Apart from competitive robotics, we also have many outreach programs. We teach SPIKE LEGO robotics to John Sinnott Elementary School students. We have also founded the M.A.R.S. program, which is a robotics workshop for elementary school students across MUSD. We also enhance our school spirit by participating in school events and activities. We recently created a Ferris wheel for the school's homecoming event.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">OUR GALLERY</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Main Photo Display */}
            <div className="relative group">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-4 border border-blue-500/30 hover:border-yellow-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
                <img
                  src={photos[currentPhotoIndex]}
                  alt={`Gallery photo ${currentPhotoIndex + 1}`}
                  className="w-full h-96 lg:h-[500px] object-cover rounded-2xl"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevPhoto}
                  className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-gray-800/80 backdrop-blur-sm text-white p-4 rounded-full border border-blue-500/30 hover:border-yellow-400/50 hover:bg-blue-600/50 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300 group"
                >
                  <ChevronLeft className="w-6 h-6 group-hover:text-yellow-400 transition-colors duration-300" />
                </button>
                
                <button
                  onClick={nextPhoto}
                  className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-gray-800/80 backdrop-blur-sm text-white p-4 rounded-full border border-blue-500/30 hover:border-yellow-400/50 hover:bg-blue-600/50 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300 group"
                >
                  <ChevronRight className="w-6 h-6 group-hover:text-yellow-400 transition-colors duration-300" />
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