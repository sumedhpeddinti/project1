import React from 'react';

const FinalCTASection: React.FC = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl mx-auto mb-8 flex items-center justify-center animate-pulse-slow glow-box">
            <span className="text-white font-bold text-2xl">D</span>
          </div>
        </div>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-glow px-4">
          Ready to join a new{' '}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent text-glow-subtle">
            Dimension
          </span>
          ?
        </h2>
        
        <p className="text-lg sm:text-xl text-slate-300 mb-12 max-w-2xl mx-auto px-4">
          The delightfully smart collaboration platform. Get started - for free.
        </p>
        
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 glow-box">
          Join waitlist
        </button>
      </div>
    </section>
  );
};

export default FinalCTASection;