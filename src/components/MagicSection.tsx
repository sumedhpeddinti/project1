import React from 'react';
import { Sparkles, Bell, Eye, Share } from 'lucide-react';

const MagicSection: React.FC = () => {
  const features = [
    {
      icon: Bell,
      title: 'Notifications',
      description: "You're always in sync.",
      delayClass: 'animate-fade-up-delay-0'
    },
    {
      icon: Eye,
      title: 'Peek Views',
      description: 'Everything you need, at a peek.',
      delayClass: 'animate-fade-up-delay-0-1'
    },
    {
      icon: Share,
      title: 'Context Sharing',
      description: 'Share information. No links. No copy paste.',
      delayClass: 'animate-fade-up-delay-0-2'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-2 h-2 bg-purple-400 rounded-full animate-float-1"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-pink-400 rounded-full animate-float-2"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-blue-400 rounded-full animate-float-3"></div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-float-1"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl mx-auto mb-6 flex items-center justify-center animate-bounce-slow glow-box">
            <Sparkles className="text-white" size={24} />
          </div>
        </div>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-up text-glow px-4">
          With magic
        </h2>
        <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8 animate-fade-up-delay-1 text-glow-subtle px-4">
          sprinkled throughout.
        </p>
        
        <p className="text-lg sm:text-xl text-slate-300 mb-16 animate-fade-up-delay-2 px-4">
          Just to make work feel exciting again.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`glow-card rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-2 ${feature.delayClass}`}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 mx-auto glow-box animate-scale-pulse">
                <feature.icon className="text-white" size={20} />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MagicSection;