import React from 'react';
import { Trophy, Users, Zap, Target, Calendar, MapPin, Award, Star, Cpu } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

const FtcTeam: React.FC = () => {
  const achievements = [
    { title: "Inspire Award", year: "2024", icon: Trophy },
    { title: "Think Award", year: "2023", icon: Award },
    { title: "Connect Award", year: "2023", icon: Star },
    { title: "Regional Finalist", year: "2024", icon: Target }
  ];

  const teamMembers = [
    {
      name: "Sriram Sivakumar",
      role: "FTC Lead",
      year: "Senior",
      image: "sriram.png"
    },
    {
      name: "Diyaan Zinjuwaria", 
      role: "Mech Lead",
      year: "Senior",
      image: "diyaan.png"
    },
    {
      name: "Arnav Gupta",
      role: "Software Lead",
      year: "Sophomore", 
      image: "gupta.jpg"
    },
    {
      name: "Maya Patel",
      role: "Outreach Coordinator",
      year: "Junior",
      specialty: "Community Engagement",
      image: "https://images.pexels.com/photos/1181562/pexels-photo-1181562.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <ThreeDBackground />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-500 rounded-full opacity-5"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-500 rounded-full opacity-5"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">FTC TEAM #27699</h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl lg:text-2xl text-white max-w-4xl mx-auto leading-relaxed font-light tracking-wide">
            Our FIRST Tech Challenge team focuses on designing, building, and programming robots 
            to compete in an alliance format against other teams while also reaching out to our community.
          </p>
        </div>
      </section>

      {/* About FTC */}
      <section className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">ABOUT FTC</h2>
              <div className="w-24 h-1 bg-yellow-500 mb-8"></div>
              <p className="text-base sm:text-lg text-gray-200 mb-6 leading-relaxed font-light tracking-wide">
                FIRST Tech Challenge students learn to design, build, and code robots to compete in an alliance format against other teams. Robots are built from a reusable platform, powered by Android technology, and can be coded using a variety of levels of Java-based programming.
              </p>
              <p className="text-base sm:text-lg text-gray-200 mb-8 leading-relaxed font-light tracking-wide">
                Our team focuses on innovative design solutions and collaborative problem-solving to create competitive robots that excel in the challenging FTC game environment.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="text-center">
                  <Cpu className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 mx-auto mb-3" />
                  <h3 className="font-bold text-white">TECHNOLOGY</h3>
                  <p className="text-sm text-gray-200">Android-based programming</p>
                </div>
                <div className="text-center">
                  <Users className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 mx-auto mb-3" />
                  <h3 className="font-bold text-white">OUTREACH</h3>
                  <p className="text-sm text-gray-200">Community engagement</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="ftcmeeting.jpg"
                alt="FTC Robot"
                className="w-full h-64 sm:h-80 md:h-96 object-contain rounded-2xl shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      {/* Team Members */}
      <section className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">TEAM LEADS</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto">
              Meet the dedicated leaders who guide our FTC #27699 team to success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {teamMembers.slice(0, 3).map((member, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                 className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full mx-auto my-4 hover:scale-110 transition-transform duration-300 cursor-pointer"
                />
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

export default FtcTeam;