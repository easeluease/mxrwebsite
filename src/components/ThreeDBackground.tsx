import React from 'react';

const ThreeDBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(20px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(40px) translateX(-25px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-50px) translateX(-30px); }
        }
        @keyframes float4 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(25px) translateX(35px); }
        }
        @keyframes glow1 {
          0%, 100% { box-shadow: 0 0 60px rgba(59, 130, 246, 0.6); }
          50% { box-shadow: 0 0 100px rgba(59, 130, 246, 0.8); }
        }
        @keyframes glow2 {
          0%, 100% { box-shadow: 0 0 50px rgba(168, 85, 247, 0.5); }
          50% { box-shadow: 0 0 80px rgba(168, 85, 247, 0.7); }
        }
        @keyframes glow3 {
          0%, 100% { box-shadow: 0 0 80px rgba(34, 197, 94, 0.4); }
          50% { box-shadow: 0 0 120px rgba(34, 197, 94, 0.6); }
        }
        @keyframes glow4 {
          0%, 100% { box-shadow: 0 0 70px rgba(236, 72, 153, 0.5); }
          50% { box-shadow: 0 0 110px rgba(236, 72, 153, 0.7); }
        }

        .orb-1 {
          animation: float1 8s ease-in-out infinite, glow1 4s ease-in-out infinite;
        }
        .orb-2 {
          animation: float2 10s ease-in-out infinite, glow2 5s ease-in-out infinite;
        }
        .orb-3 {
          animation: float3 12s ease-in-out infinite, glow3 6s ease-in-out infinite;
        }
        .orb-4 {
          animation: float4 9s ease-in-out infinite, glow4 4.5s ease-in-out infinite;
        }
      `}</style>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900 opacity-30"></div>

      <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-blue-500/20 orb-1 blur-3xl"></div>

      <div className="absolute bottom-32 right-20 w-56 h-56 rounded-full bg-purple-500/15 orb-2 blur-3xl"></div>

      <div className="absolute top-1/3 right-10 w-48 h-48 rounded-full bg-green-500/10 orb-3 blur-3xl"></div>

      <div className="absolute bottom-20 left-1/4 w-44 h-44 rounded-full bg-pink-500/15 orb-4 blur-3xl"></div>

      <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-blue-400/5 -translate-x-1/2 -translate-y-1/2 blur-3xl animate-pulse"></div>
    </div>
  );
};

export default ThreeDBackground;