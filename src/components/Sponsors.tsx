import React from 'react';
import { Building2, Award, Zap, Target, Users, TrendingUp } from 'lucide-react';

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
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-6xl font-black text-white mb-6 tracking-tight">
              OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">SPONSORS</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
              Meet the incredible companies and organizations that power our robotics journey and make our innovations possible.
            </p>
          </div>
        </div>
      </div>

      {/* Meet Our Sponsors Section */}
      <section className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">MEET OUR SPONSORS</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
              We're grateful for the support of these amazing organizations that help make our robotics dreams a reality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Milpitas Unified School District */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-white rounded-xl p-6 mb-6 h-32 flex items-center justify-center">
                <img 
                  src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=200&h=100" 
                  alt="Milpitas Unified School District" 
                  className="max-h-20 max-w-full object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Milpitas Unified School District</h3>
              <p className="text-yellow-400 font-semibold mb-2">Education Partner</p>
              <p className="text-gray-200 text-sm">Supporting STEM education and providing facilities for our robotics program</p>
            </div>

            {/* Milpitas High School */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-white rounded-xl p-6 mb-6 h-32 flex items-center justify-center">
                <img 
                  src="https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=200&h=100" 
                  alt="Milpitas High School" 
                  className="max-h-20 max-w-full object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Milpitas High School</h3>
              <p className="text-yellow-400 font-semibold mb-2">Host Institution</p>
              <p className="text-gray-200 text-sm">Our home base providing workspace, tools, and administrative support</p>
            </div>

            {/* Parent & Community Support */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-white rounded-xl p-6 mb-6 h-32 flex items-center justify-center">
                <img 
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=200&h=100" 
                  alt="Community Support" 
                  className="max-h-20 max-w-full object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Parent & Community Network</h3>
              <p className="text-yellow-400 font-semibold mb-2">Community Partners</p>
              <p className="text-gray-200 text-sm">Dedicated families and community members supporting our mission</p>
            </div>

            {/* FIRST Organization */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-white rounded-xl p-6 mb-6 h-32 flex items-center justify-center">
                <img 
                  src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=200&h=100" 
                  alt="FIRST Robotics" 
                  className="max-h-20 max-w-full object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">FIRST Robotics</h3>
              <p className="text-yellow-400 font-semibold mb-2">Program Partner</p>
              <p className="text-gray-200 text-sm">Providing the competitive framework and global robotics community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-white mb-6 tracking-tight">READY TO SPONSOR?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed font-light tracking-wide">
            Join our mission to inspire the next generation of engineers and innovators. Your support makes a lasting impact.
          </p>
          <button 
            onClick={() => setActiveTab?.('contact')}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-12 py-4 rounded-full text-lg font-bold uppercase tracking-wide hover:shadow-2xl hover:shadow-yellow-500/50 hover:scale-105 transition-all duration-300 group"
          >
            <span className="group-hover:text-white transition-colors duration-300">Contact Us Today</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sponsors;