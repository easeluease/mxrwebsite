import React from 'react';
import { ArrowRight, Users, Trophy, Lightbulb, Calendar, MapPin } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <ThreeDBackground />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-500 rounded-full opacity-5"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 leading-tight">
                <span className="block tracking-wide">MILPITAS <span className="text-yellow-400">XTREME</span> ROBOTICS</span>
              </h1>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setActiveTab('sponsors')}
                  className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg text-lg font-bold uppercase tracking-wide transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
                >
                  <span>Sponsor Us!</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setActiveTab('contact')}
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg text-lg font-bold uppercase tracking-wide transition-all duration-200"
                >
                  Contact
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="relative group">
                {/* Animated background elements */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-60 transition-all duration-700 animate-pulse"></div>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-20 group-hover:opacity-40 transition-all duration-500"></div>
                
                {/* Main image container */}
                <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 group-hover:border-cyan-400/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-cyan-500/25 transform group-hover:scale-105 group-hover:rotate-1">
                  {/* Futuristic corner accents */}
                  <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"></div>
                  <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"></div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"></div>
                  
                  {/* Scanning line effect */}
                  <div className="absolute inset-0 overflow-hidden rounded-xl">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500" style={{animationDelay: '0.5s'}}></div>
                  </div>
                  
                <img
                  src="/homePage1.png"
                  alt="Robotics team working"
                  className="w-full h-auto object-contain rounded-xl group-hover:brightness-110 transition-all duration-500 transform group-hover:scale-[1.02] min-h-[300px] sm:min-h-[400px]"
                />
                  
                  {/* Holographic overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-yellow-400 mb-2">50+</div>
              <p className="text-gray-200 font-semibold uppercase tracking-wide text-xs sm:text-sm">Team Members</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-yellow-400 mb-2">8</div>
              <p className="text-gray-200 font-semibold uppercase tracking-wide text-xs sm:text-sm">Awards Won</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-yellow-400 mb-2">15+</div>
              <p className="text-gray-200 font-semibold uppercase tracking-wide text-xs sm:text-sm">Years Active</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Members Section */}
      <section className="py-16 sm:py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">Meet our Club Officers</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {/* Team Member 1 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center items-center p-4 sm:p-6">
                <img
                  src="justin.jpg"
                  alt=""
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer filter brightness-110 contrast-110 saturate-110"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Justin Chung</h3>
                <p className="text-yellow-600 font-semibold mb-2">President</p>
                <p className="text-sm text-gray-300 mb-2 font-medium">Junior</p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center items-center p-4 sm:p-6">
                <img
                  src="sriram.png"
                  alt="Sriram Sivakumar"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer filter brightness-110 contrast-110 saturate-110"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Sriram Sivakumar</h3>
                <p className="text-yellow-600 font-semibold mb-2">Vice President</p>
                <p className="text-sm text-gray-300 mb-2 font-medium">Senior</p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center items-center p-4 sm:p-6">
                <img
                  src="diyaan.jpg"
                  alt="Diyaan Zinjuwaria"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer filter brightness-110 contrast-110 saturate-110"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Diyaan Zinjuwaria</h3>
                <p className="text-yellow-600 font-semibold mb-2"> Secretary</p>
                <p className="text-sm text-gray-300 mb-2 font-medium">Senior</p>
              </div>
            </div>

            {/* Team Member 4 */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center items-center p-4 sm:p-6">
                <img
                  src="Ryan.png"
                  alt="Emma Kim"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer filter brightness-110 contrast-110 saturate-110"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Ryan Stanley</h3>
                <p className="text-yellow-600 font-semibold mb-2">Treasurer</p>
                <p className="text-sm text-gray-300 mb-2 font-medium">Sophomore</p>
              </div>
            </div>

          </div>

          {/* Call to Action */}
        </div>
      </section>
    </div>
  );
};

export default Home;