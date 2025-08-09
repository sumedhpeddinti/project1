import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="particles-container">
      {/* Floating particles */}
      <div className="particle w-1 h-1 bg-purple-400/30 animate-particle-1" style={{ left: '10%' }}></div>
      <div className="particle w-2 h-2 bg-pink-400/20 animate-particle-2" style={{ left: '20%' }}></div>
      <div className="particle w-1.5 h-1.5 bg-blue-400/25 animate-particle-3" style={{ left: '30%' }}></div>
      <div className="particle w-1 h-1 bg-purple-300/35 animate-particle-4" style={{ left: '40%' }}></div>
      <div className="particle w-2.5 h-2.5 bg-pink-300/15 animate-particle-5" style={{ left: '50%' }}></div>
      <div className="particle w-1 h-1 bg-indigo-400/30 animate-particle-1" style={{ left: '60%', animationDelay: '5s' }}></div>
      <div className="particle w-1.5 h-1.5 bg-purple-400/25 animate-particle-2" style={{ left: '70%', animationDelay: '8s' }}></div>
      <div className="particle w-1 h-1 bg-pink-400/30 animate-particle-3" style={{ left: '80%', animationDelay: '3s' }}></div>
      <div className="particle w-2 h-2 bg-blue-300/20 animate-particle-4" style={{ left: '90%', animationDelay: '12s' }}></div>
      <div className="particle w-1 h-1 bg-purple-500/25 animate-particle-5" style={{ left: '15%', animationDelay: '7s' }}></div>
      
      {/* Additional scattered particles */}
      <div className="particle w-1 h-1 bg-indigo-300/20 animate-particle-2" style={{ left: '25%', animationDelay: '15s' }}></div>
      <div className="particle w-1.5 h-1.5 bg-pink-500/15 animate-particle-1" style={{ left: '35%', animationDelay: '10s' }}></div>
      <div className="particle w-1 h-1 bg-purple-300/30 animate-particle-4" style={{ left: '45%', animationDelay: '6s' }}></div>
      <div className="particle w-2 h-2 bg-blue-400/18 animate-particle-3" style={{ left: '55%', animationDelay: '14s' }}></div>
      <div className="particle w-1 h-1 bg-pink-400/25 animate-particle-5" style={{ left: '65%', animationDelay: '4s' }}></div>
      <div className="particle w-1.5 h-1.5 bg-indigo-400/22 animate-particle-1" style={{ left: '75%', animationDelay: '11s' }}></div>
      <div className="particle w-1 h-1 bg-purple-400/28 animate-particle-2" style={{ left: '85%', animationDelay: '9s' }}></div>
      <div className="particle w-2 h-2 bg-pink-300/16 animate-particle-4" style={{ left: '95%', animationDelay: '13s' }}></div>
      
      {/* Larger floating elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-xl animate-float-1"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-blue-500/8 to-indigo-500/8 rounded-full blur-lg animate-float-2"></div>
      <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-pink-500/4 to-purple-500/4 rounded-full blur-2xl animate-float-3"></div>
      <div className="absolute top-1/3 right-1/3 w-28 h-28 bg-gradient-to-r from-indigo-500/6 to-purple-500/6 rounded-full blur-xl animate-float-1" style={{ animationDelay: '3s' }}></div>
      <div className="absolute bottom-20 right-10 w-36 h-36 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-2xl animate-float-2" style={{ animationDelay: '6s' }}></div>
    </div>
  );
};

export default AnimatedBackground;