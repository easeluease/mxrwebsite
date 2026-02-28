import React, { useState } from 'react';
import { Cog, Menu, X, ChevronDown } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navigation = ({ activeTab, setActiveTab }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTeamsDropdownOpen, setIsTeamsDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'teams', label: 'Our Teams', hasDropdown: true },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'blogs', label: 'Blogs' },
    { id: 'contact', label: 'Contact' }
  ];

  const teamOptions = [
    { id: 'vex-1669x', label: 'VEX 1669X' },
    { id: 'ftc-27699', label: 'FTC #27699' }
  ];
  return (
    <nav className="bg-gray-900 shadow-2xl sticky top-0 z-50 border-b border-blue-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 sm:h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center group">
              <img 
                src="/image.png" 
                alt="Milpitas Xtreme Robotics Logo" 
                className="w-14 h-14 sm:w-12 sm:h-12 mr-3 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/50 group-hover:scale-110 rounded-lg"
              />
              <div className="group-hover:text-blue-400 transition-colors duration-300">
                <h1 className="text-2xl sm:text-xl font-black text-white tracking-tight">MXR</h1>
              </div>
            </div>
          
          <div className="flex items-center">
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {navItems.map((item) => (
                <div key={item.id} className="relative">
                  {item.hasDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setIsTeamsDropdownOpen(true)}
                      onMouseLeave={() => setIsTeamsDropdownOpen(false)}
                    >
                      <button
                        className={`px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-300 relative group flex items-center ${
                          activeTab.startsWith('team') || activeTab === 'teams'
                            ? 'text-yellow-400'
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        {item.label}
                        <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isTeamsDropdownOpen ? 'rotate-180' : ''}`} />
                        <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                          activeTab.startsWith('team') || activeTab === 'teams' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`} />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </button>
                      
                      {/* Dropdown Menu */}
                      <div className={`absolute top-full left-0 mt-1 w-48 bg-gray-800 border border-blue-500/30 rounded-lg shadow-2xl transition-all duration-200 ${
                        isTeamsDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}>
                        {teamOptions.map((team) => (
                          <button
                            key={team.id}
                            onClick={() => setActiveTab(team.id)}
                            className={`w-full text-left px-4 py-3 text-sm font-bold uppercase tracking-wide transition-all duration-200 first:rounded-t-lg last:rounded-b-lg ${
                              activeTab === team.id
                                ? 'text-yellow-400 bg-blue-500/20'
                                : 'text-gray-300 hover:text-white hover:bg-blue-500/10'
                            }`}
                          >
                            {team.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className={`px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-300 relative group ${
                        activeTab === item.id
                          ? 'text-yellow-400'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                        activeTab === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`} />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

            <div className="md:hidden absolute right-6 top-1/2 -translate-y-1/2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white transition-colors duration-300 group"
            >
              <svg className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-blue-500/30 absolute top-full left-0 right-0 shadow-2xl">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.id}>
                {item.hasDropdown ? (
                  <>
                    <div className="px-3 py-2 text-base font-bold uppercase tracking-wide text-gray-300 border-b border-gray-700">
                      {item.label}
                    </div>
                    {teamOptions.map((team) => (
                      <button
                        key={team.id}
                        onClick={() => {
                          setActiveTab(team.id);
                          setIsMenuOpen(false);
                        }}
                        className={`block px-6 py-3 text-sm font-bold uppercase tracking-wide w-full text-left transition-all duration-300 rounded-lg group touch-manipulation ${
                          activeTab === team.id
                            ? 'text-yellow-400 bg-blue-500/20'
                            : 'text-gray-300 hover:text-white hover:bg-blue-500/10'
                        }`}
                        type="button"
                      >
                        {team.label}
                      </button>
                    ))}
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`block px-3 py-3 text-base font-bold uppercase tracking-wide w-full text-left transition-all duration-300 rounded-lg group touch-manipulation relative ${
                      activeTab === item.id
                        ? 'text-yellow-400 bg-blue-500/20'
                        : 'text-gray-300 hover:text-white hover:bg-blue-500/10'
                    }`}
                    type="button"
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
      </nav>
  );
};

export default Navigation;