import React from 'react';
import { Trophy, Users, Zap, Target, Calendar, MapPin, Award, Star } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

const VexTeam: React.FC = () => {
  const achievements = [
    { title: "World Qualification", year: "2018-2024", icon: Trophy },
    { title: "California Championship Qualification", year: "2018-2025", icon: Award },
    { title: "Skills Champion", year: "2023", icon: Star },
    { title: "Tournament Champion", year: "2024", icon: Target }
  ];

  const teamMembers = [
    {
      name: "Justin Chung",
      role: "Team Captain",
      year: "Junior",
      image: "justin.png"
    },
    {
      name: "Justin Chung", 
      role: "Build Lead",
      year: "Junior",
      image: "justin.png"
    },
    {
      name: "Oliver Ma",
      role: "Code Lead",
      year: "Senior", 
      image: "oliver.png"
    },
    {
      name: "Emma Kim",
      role: "Driver",
      year: "Sophomore",
      specialty: "Robot Operation",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-700">
      <ThreeDBackground />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-600 to-red-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-15"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-orange-400 rounded-full opacity-10"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">VEX TEAM 1669X</h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8"></div>
        </div>
      </section>

      {/* About VEX */}
      <section className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">ABOUT VEX ROBOTICS</h2>
              <div className="w-24 h-1 bg-yellow-500 mb-8"></div>
              <p className="text-base sm:text-lg text-gray-200 mb-6 leading-relaxed font-light tracking-wide">
                VEX is a competition in which we build and code a small robot, compete in a team, and complete tasks to gain points. This is our fifth year competing in VEX and our team is only getting better.
              </p>
              <p className="text-base sm:text-lg text-gray-200 mb-8 leading-relaxed font-light tracking-wide">
                This year, our main team, 1669X will be carrying on from last year's stellar performance! Our team are looking forward to competing and mentoring our inexperienced members this year. We all look forward to seeing where we'll go in as a VEX team!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="text-center">
                  <Zap className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 mx-auto mb-3" />
                  <h3 className="font-bold text-white">INNOVATION</h3>
                  <p className="text-sm text-gray-200">Creative problem solving</p>
                </div>
                <div className="text-center">
                  <Users className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 mx-auto mb-3" />
                  <h3 className="font-bold text-white">TEAMWORK</h3>
                  <p className="text-sm text-gray-200">Collaborative engineering</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/vexPic2.webp"
                alt="VEX Robot"
                className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-2xl shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-red-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">TEAM LEADS</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto">
              Meet the dedicated leaders who guide our VEX 1669X team to success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {teamMembers.slice(0, 3).map((member, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center items-center p-4 sm:p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-yellow-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-sm text-gray-300 mb-2 font-medium">{member.year}</p>
                  <p className="text-gray-200 text-sm">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VexTeam;