import React from 'react';

const AnnouncementBanner: React.FC = () => {
  return (
    <div className="pt-20 pb-8">
      <div className="flex justify-center">
        <div className="glass-effect border border-slate-700/50 rounded-full px-4 py-2 animate-fade-in glow-card hover:scale-105 transition-all duration-300">
          <p className="text-slate-300 text-sm">
            ✨ <span className="text-white font-medium">Announcing our $1.4M Fundraise</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBanner;