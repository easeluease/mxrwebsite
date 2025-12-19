import React from 'react';
import { Users, Code, Wrench, Lightbulb, Shield, Megaphone, Star, Award } from 'lucide-react';

const Team: React.FC = () => {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Team Captain",
      year: "Senior",
      bio: "Leads the team with passion for robotics and exceptional organizational skills. Coordinates all team activities and represents us at competitions.",
      icon: Shield,
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      specialty: "Leadership & Strategy"
    },
    {
      name: "Sarah Johnson",
      role: "Lead Engineer",
      year: "Junior",
      bio: "Mechanical design expert with advanced CAD skills. Sarah leads the construction and design of our competition robots.",
      icon: Wrench,
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      specialty: "Mechanical Engineering"
    },
    {
      name: "Marcus Rodriguez",
      role: "Head Programmer",
      year: "Senior",
      bio: "Software development specialist focusing on autonomous systems and sensor integration. Marcus codes the intelligence behind our robots.",
      icon: Code,
      image: "https://images.pexels.com/photos/1181391/pexels-photo-1181391.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      specialty: "Programming & AI"
    },
    {
      name: "Emma Kim",
      role: "Design Lead",
      year: "Sophomore",
      bio: "Creative designer with expertise in user experience and visual design. Emma ensures our robots are both functional and beautiful.",
      icon: Lightbulb,
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      specialty: "Design & UX"
    },
    {
      name: "David Park",
      role: "Strategy Coordinator",
      year: "Junior",
      bio: "Analytical thinker who develops competition strategies and analyzes game rules. David's tactical approach gives us the competitive edge.",
      icon: Users,
      image: "https://images.pexels.com/photos/1181825/pexels-photo-1181825.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      specialty: "Strategy & Analysis"
    },
    {
      name: "Jessica Wong",
      role: "Outreach Manager",
      year: "Senior",
      bio: "Community engagement specialist managing our social media and outreach programs. Jessica spreads our passion for robotics to others.",
      icon: Megaphone,
      image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      specialty: "Communications & Outreach"
    }
  ];

  const departments = [
    {
      name: "MECHANICAL",
      icon: Wrench,
      color: "bg-blue-700",
      description: "Design, build, and test robot mechanisms",
      members: 15
    },
    {
      name: "PROGRAMMING",
      icon: Code,
      color: "bg-yellow-500",
      description: "Develop autonomous and teleoperated code",
      members: 12
    },
    {
      name: "ELECTRICAL",
      icon: Star,
      color: "bg-blue-700",
      description: "Wire, troubleshoot, and maintain electronics",
      members: 8
    },
    {
      name: "BUSINESS",
      icon: Award,
      color: "bg-yellow-500",
      description: "Manage outreach, awards, and team operations",
      members: 10
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-6xl font-black mb-6">OUR TEAM</h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed font-light tracking-wide">
            Our team consists of students with diverse skills – from engineers and designers 
            to programmers and strategists. We work together to design, build, and program 
            robots that are ready for competition.
          </p>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-black text-blue-700 mb-2">50+</div>
              <p className="text-gray-600 font-semibold uppercase tracking-wide text-sm">Active Members</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-black text-blue-700 mb-2">4</div>
              <p className="text-gray-600 font-semibold uppercase tracking-wide text-sm">Departments</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-black text-blue-700 mb-2">6</div>
              <p className="text-gray-600 font-semibold uppercase tracking-wide text-sm">Team Leaders</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-black text-blue-700 mb-2">100%</div>
              <p className="text-gray-600 font-semibold uppercase tracking-wide text-sm">Dedication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-blue-700 mb-4">DEPARTMENTS</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light tracking-wide">
              Our team is organized into specialized departments, each focusing on different 
              aspects of robot development and team operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept, index) => {
              const IconComponent = dept.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:bg-gray-100 transition-colors duration-300">
                  <div className={`${dept.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-blue-700 mb-2">{dept.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
                  <div className="text-2xl font-bold text-yellow-500">{dept.members}</div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Members</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-blue-700 mb-4">LEADERSHIP TEAM</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light tracking-wide">
              Meet the dedicated leaders who guide our team to success and inspire 
              innovation in everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => {
              const IconComponent = member.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-yellow-500 p-2 rounded-full">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute bottom-4 left-4 bg-blue-700 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {member.year}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-blue-700 mb-1">{member.name}</h3>
                    <p className="text-yellow-600 font-semibold mb-2">{member.role}</p>
                    <p className="text-sm text-gray-500 mb-3 font-medium">{member.specialty}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <Users className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl font-black mb-6">JOIN OUR TEAM</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed font-light tracking-wide">
            We're always looking for passionate students who want to learn, grow, and contribute 
            to our robotics community. No experience required – just enthusiasm!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-bold uppercase tracking-wide transition-colors duration-200">
              Get Involved
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-bold uppercase tracking-wide transition-colors duration-200">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;