import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-slate-950 to-slate-950"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-up text-glow px-4">
          Dimension is the new{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent animate-gradient text-glow-subtle">
            standard
          </span>{' '}
          for{' '}
          <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent text-glow-subtle">
            collaboration
          </span>
        </h1>
        
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto animate-fade-up-delay-1 px-4">
          Chat, code, cloud, deployments, and more.
        </p>
        
        <div className="mt-10 flex flex-col items-center justify-center gap-4 animate-fade-up-delay-2">
          <div className="flex flex-col sm:flex-row w-full max-w-md">
            <input
              type="email"
              placeholder="Email address..."
              className="px-6 py-3 glass-effect border border-slate-600 rounded-lg sm:rounded-l-lg sm:rounded-r-none text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:glow-box w-full transition-all duration-300"
            />
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg sm:rounded-l-none sm:rounded-r-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 glow-box mt-3 sm:mt-0 w-full sm:w-auto whitespace-nowrap">
              Join waitlist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;