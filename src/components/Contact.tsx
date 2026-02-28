import React, { useState } from 'react';
import { Mail, Linkedin, MapPin, Instagram, Facebook, Twitter, Send, Clock, User, MessageSquare } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

const Contact: React.FC = () => {
  const [showCopiedNotification, setShowCopiedNotification] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleLinkedInClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText('mxrmhs@gmail.com');
      setShowCopiedNotification(true);
      setTimeout(() => {
        setShowCopiedNotification(false);
      }, 4000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "EMAIL",
      primary: "mxrmhs@gmail.com",
      secondary: ""
    },
    {
      icon: Linkedin,
      title: "LINKEDIN",
      primary: "Milpitas High Robotics",
      secondary: ""
    },
    {
      icon: MapPin,
      title: "LOCATION",
      primary: "Milpitas High School",
      secondary: "1285 Escula Pkwy, Milpitas, CA 95035"
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      name: "Instagram",
      url: "#",
      handle: "@mhs_robotics",
      color: "hover:text-pink-500"
    },
    {
      icon: Facebook,
      name: "Facebook",
      url: "#",
      handle: "MHS Robotics Club",
      color: "hover:text-blue-600"
    },
    {
      icon: Twitter,
      name: "Twitter",
      url: "#",
      handle: "@mhsrobotics",
      color: "hover:text-blue-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <ThreeDBackground />
      {/* Copied to Clipboard Notification */}
      {showCopiedNotification && (
        <div className="fixed top-20 right-6 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-semibold">Copied to Clipboard!</span>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-500 rounded-full opacity-5"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">CONTACT US</h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl lg:text-2xl text-white max-w-4xl mx-auto leading-relaxed font-light tracking-wide">
            Have questions? Reach out to us through any of the links listed below.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              const isEmail = info.title === "EMAIL";
             const isLocation = info.title === "LOCATION";
              return (
                <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 transform">
                  {isEmail ? (
                    <div 
                      onClick={handleLinkedInClick}
                      className="block"
                    >
                      <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                        <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-white mb-2 uppercase tracking-wide">{info.title}</h3>
                      <p className="text-yellow-400 font-bold mb-2 hover:text-yellow-300 transition-colors duration-200 underline">{info.primary}</p>
                    </div>
                  ) : (
                 isLocation ? (
                   <a 
                     href="https://maps.app.goo.gl/ne4k3vTc18CMF6jz7" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="block"
                   >
                     <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                       <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                     </div>
                     <h3 className="text-base sm:text-lg font-black text-white mb-2 uppercase tracking-wide">{info.title}</h3>
                     <p className="text-yellow-400 font-bold mb-2 hover:text-yellow-300 transition-colors duration-200 underline">{info.primary}</p>
                   </a>
                 ) : (
                  <a 
                    href="https://www.linkedin.com/company/milpitas-xtreme-robotics" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-yellow-500 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                      <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white mb-2 uppercase tracking-wide">{info.title}</h3>
                    <p className="text-yellow-400 font-bold mb-2 hover:text-yellow-300 transition-colors duration-200 underline">{info.primary}</p>
                  </a>
                 )
                  )}
                  {info.secondary && <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">{info.secondary}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;