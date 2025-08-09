import React from 'react';
import { MessageSquare, Users, Code, Settings } from 'lucide-react';

const ChatInterface: React.FC = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Chat Interface Mockup */}
          <div className="glass-effect-strong rounded-2xl glow-box shadow-2xl overflow-hidden animate-fade-up transform hover:scale-[1.02] transition-all duration-500">
            <div className="flex flex-col md:flex-row">
              {/* Sidebar - Hidden on mobile, shown on md+ */}
              <div className="hidden md:block w-64 glass-effect border-r border-slate-700/50 p-4">
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg glow-card animate-scale-pulse"></div>
                  <span className="text-white font-medium">Dimension</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 p-2 rounded-lg glow-card text-white">
                    <MessageSquare size={16} />
                    <span>Chat</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 rounded-lg text-slate-400 hover:glow-card hover:text-white transition-all duration-300 cursor-pointer">
                    <Code size={16} />
                    <span>Code</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 rounded-lg text-slate-400 hover:glow-card hover:text-white transition-all duration-300 cursor-pointer">
                    <Users size={16} />
                    <span>Team</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 rounded-lg text-slate-400 hover:glow-card hover:text-white transition-all duration-300 cursor-pointer">
                    <Settings size={16} />
                    <span>Settings</span>
                  </div>
                </div>
              </div>
              
              {/* Main Chat Area */}
              <div className="flex-1 p-4 md:p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white text-lg font-semibold">Core Team</h3>
                  <div className="flex items-center space-x-2">
                    <span className="hidden sm:inline text-slate-400 text-sm">Members • 3</span>
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-500 rounded-full border-2 border-slate-800 glow-card"></div>
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-pink-500 rounded-full border-2 border-slate-800 glow-card"></div>
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-orange-500 rounded-full border-2 border-slate-800 glow-card"></div>
                    </div>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="space-y-4">
                  <div className="animate-message-slide-1">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-500 rounded-full glow-card flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-white font-medium">Toby</span>
                          <span className="text-slate-500 text-xs">2:14 PM</span>
                        </div>
                        <p className="text-slate-300 text-sm md:text-base">Hey! API I wanted to check in with you on the next release and bug list. Do you think we'll be able to build the latest with the team on Friday?</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="animate-message-slide-2">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-pink-500 rounded-full glow-card flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-white font-medium">Ari</span>
                          <span className="text-slate-500 text-xs">2:17 PM</span>
                        </div>
                        <p className="text-slate-300 text-sm md:text-base">There are a few items on the roadmap that need to be addressed on IOS.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="animate-message-slide-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-orange-500 rounded-full glow-card flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-white font-medium">Tyler</span>
                          <span className="text-slate-500 text-xs">2:20 PM</span>
                        </div>
                        <p className="text-slate-300 text-sm md:text-base">Sounds like if you're coding to break on Friday it sounds more on brand!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatInterface;