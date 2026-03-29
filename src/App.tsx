import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navigation from './components/Navigation';
import SponsorButton from './components/SponsorButton';
import Home from './components/Home';
import About from './components/About';
import VexTeam from './components/VexTeam';
import FtcTeam from './components/FtcTeam';
import Sponsors from './components/Sponsors';
import Contact from './components/Contact';
import Blogs from './components/Blogs';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={handleTabChange} />;
      case 'about':
        return <About />;
      case 'vex-1669x':
        return <VexTeam />;
      case 'ftc-27699':
        return <FtcTeam />;
      case 'sponsors':
        return <Sponsors setActiveTab={handleTabChange} />;
      case 'blogs':
        return <Blogs />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActiveTab={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeTab={activeTab} setActiveTab={handleTabChange} />
      <main>
        {renderActiveComponent()}
      </main>
      
      {/* Floating Sponsor Button */}
      <SponsorButton setActiveTab={handleTabChange} />
      
      <Analytics />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <div className="mb-4 flex items-center">
                <img 
                  src="/image.png" 
                  alt="Milpitas Xtreme Robotics Logo" 
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg"
                />
              </div>
              <div className="text-gray-300 leading-relaxed">
                <p className="mb-2 text-sm sm:text-base">
                  Developed by Shobhit Jain
                </p>
                <p className="text-gray-300 text-sm sm:text-base">
                  Content provided by members of MXR
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4 uppercase tracking-wide">MHS ROBOTICS</h4>
              <div className="text-gray-300 leading-relaxed">
                <p className="mb-3 sm:mb-4 text-sm sm:text-base">
                  Milpitas Xtreme Robotics is Milpitas High's official robotics club, but
                </p>
                <p className="text-sm sm:text-base">
                  we're more than just that.
                </p>
              </div>
            </div>
            <div className="sm:ml-8">
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4 uppercase tracking-wide">Quick Links</h4>
              <div className="space-y-2">
                {['About', 'VEX Team', 'FTC Team', 'Sponsors', 'Blogs', 'Contact'].map((link) => (
                  <button
                    key={link}
                    onClick={() => {
                      if (link === 'VEX Team') handleTabChange('vex-1669x');
                      else if (link === 'FTC Team') handleTabChange('ftc-27699');
                      else handleTabChange(link.toLowerCase().replace(' ', '-'));
                    }}
                    className="block text-gray-300 hover:text-yellow-400 transition-colors duration-200 font-semibold text-sm sm:text-base"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4 uppercase tracking-wide">Follow Us</h4>
              <div className="flex space-x-3 sm:space-x-4">
                <a
                  href="https://www.instagram.com/milpitasxrobotics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 p-2 sm:p-3 rounded-full hover:scale-110 transition-transform duration-300 group"
                  aria-label="Follow us on Instagram"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@mhsmxr?_t=ZT-90OTBwLTRgD&_r=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black p-2 sm:p-3 rounded-full hover:scale-110 transition-transform duration-300 group"
                  aria-label="Follow us on TikTok"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@MilpitasXtremeRoboticsX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 p-2 sm:p-3 rounded-full hover:scale-110 transition-transform duration-300 group"
                  aria-label="Follow us on YouTube"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 sm:pt-8 text-center">
            <p className="text-gray-400 text-sm sm:text-base">
              © 2025 Milpitas High School Robotics Club. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;