import React from 'react';
import { Building2, Award, Zap, Target, Users, TrendingUp } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

interface SponsorsProps {
  setActiveTab?: (tab: string) => void;
}

const Sponsors: React.FC<SponsorsProps> = ({ setActiveTab }) => {
  const currentSponsors = [
    { name: 'Sponsor 1', level: 'Platinum', logo: '/sponsor1.png', contribution: '$10,000+' },
    { name: 'Sponsor 2', level: 'Gold', logo: '/sponsor2.png', contribution: '$5,000+' },
    { name: 'Sponsor 3', level: 'Silver', logo: '/sponsor3.png', contribution: '$2,500+' },
    { name: 'Sponsor 4', level: 'Bronze', logo: '/sponsor4.png', contribution: '$1,000+' },
    { name: 'Sponsor 5', level: 'Platinum', logo: '/sponsor5.png', contribution: '$10,000+' },
    { name: 'Sponsor 6', level: 'Gold', logo: '/sponsor6.png', contribution: '$5,000+' },
    { name: 'Sponsor 7', level: 'Silver', logo: '/sponsor7.png', contribution: '$2,500+' },
    { name: 'Sponsor 8', level: 'Bronze', logo: '/sponsor8.png', contribution: '$1,000+' },
  ];

  const sponsorshipTiers = [
    {
      name: 'Platinum',
      amount: '$10,000+',
      color: 'from-gray-300 to-gray-500',
      benefits: ['Logo on robot', 'Website homepage feature', 'Social media mentions', 'Competition banners', 'Annual report inclusion', 'VIP event access']
    },
    {
      name: 'Gold',
      amount: '$5,000+',
      color: 'from-yellow-400 to-yellow-600',
      benefits: ['Logo on robot', 'Website feature', 'Social media mentions', 'Competition banners', 'Annual report inclusion']
    },
    {
      name: 'Silver',
      amount: '$2,500+',
      color: 'from-gray-400 to-gray-600',
      benefits: ['Website listing', 'Social media mentions', 'Competition banners', 'Annual report inclusion']
    },
    {
      name: 'Bronze',
      amount: '$1,000+',
      color: 'from-orange-400 to-orange-600',
      benefits: ['Website listing', 'Social media mentions', 'Annual report inclusion']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <ThreeDBackground />
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-2 tracking-tight">
              OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">SPONSORS</span>
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mb-6"></div>
            <p className="text-base sm:text-lg text-gray-300 max-w-3xl leading-relaxed font-light tracking-wide">
              Meet the incredible companies and organizations that power our robotics journey and make our innovations possible.
            </p>
          </div>
        </div>
      </div>

      {/* Meet Our Sponsors Section */}
      <section className="py-16 sm:py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2025 Sponsorship Packet */}
          <div className="mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3 tracking-tight">2025 SPONSORSHIP PACKET</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mb-6"></div>
            <p className="text-base sm:text-lg text-gray-200 max-w-3xl leading-relaxed font-light tracking-wide mb-8">
              View our comprehensive sponsorship packet to learn more about partnership opportunities and how your support makes a difference.
            </p>

            {/* Embedded Canva Design */}
            <div className="max-w-6xl bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 sm:p-4 shadow-2xl">
              <div className="relative w-full" style={{ paddingBottom: '75%' }}>
                <iframe
                  src="sponsorship.pdf"
                  className="absolute top-0 left-0 w-full h-full rounded-xl"
                  allowFullScreen
                  title="2025 Sponsorship Packet"
                />
              </div>
              <div className="mt-4 text-left">
                <a
                  href="https://drive.google.com/file/d/1oAD4qpKBX6RsjeztBLKJn1CZSLM9WmTJ/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wide hover:shadow-xl hover:shadow-yellow-500/50 hover:scale-105 transition-all duration-300 group"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                  <span className="group-hover:text-white transition-colors duration-300">View Full Screen</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;