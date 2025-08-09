import React from 'react';
import { Code, Users, Zap, Brain, GitBranch, MessageSquare } from 'lucide-react';

const BuildSoftwareSection: React.FC = () => {
  const features = [
    {
      icon: MessageSquare,
      title: 'Chat',
      description: 'Collaborate with team members using our powerful service integrations.'
    },
    {
      icon: GitBranch,
      title: 'Deployments',
      description: 'View, merge, and deploy your work without directly from Dimension.'
    },
    {
      icon: Code,
      title: 'Code Explorer',
      description: 'View and edit your repository directly from Dimension.'
    },
    {
      icon: Zap,
      title: 'Tasks',
      description: 'View from and edit GitHub issues from inside of Dimension - with one try.'
    },
    {
      icon: Users,
      title: 'Inbox',
      description: 'Stay up to date on the latest information from your organization.'
    },
    {
      icon: Brain,
      title: 'AI',
      description: 'AI to help you be faster on everyday tasks. Created for Dimension.'
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl mx-auto mb-6 flex items-center justify-center glow-box animate-scale-pulse">
            <Code className="text-white" size={24} />
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-glow px-4">
            Build software{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent text-glow-subtle">
              faster
            </span>
            ,{' '}
            <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent text-glow-subtle">
              together
            </span>
            .
          </h2>
          
          <p className="text-lg sm:text-xl text-slate-300 px-4">
            The most complete developer experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="space-y-6">
            <div className="glow-box rounded-2xl p-8 transform hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-center mb-6">
                <Users className="text-purple-400 mr-4" size={24} />
                <h3 className="text-white text-xl font-semibold">Collaborate on everything.</h3>
              </div>
              <p className="text-slate-300 mb-6">
                Make it easier to get in touch and work with your team every step of the way.
              </p>
              
              {/* Mock collaboration interface */}
              <div className="glass-effect rounded-lg p-4 glow-card">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-6 h-6 bg-purple-500 rounded-full glow-card"></div>
                  <span className="text-white text-sm font-medium">Toby</span>
                  <span className="text-slate-500 text-xs">11:42</span>
                </div>
                <p className="text-slate-300 text-sm mb-2">Cool - have a few improvements in mind -</p>
                <div className="glass-effect-strong rounded p-2 text-xs text-slate-300 glow-card">
                  (let's fix a need)
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="glow-box rounded-2xl p-8 transform hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-center mb-6">
                <Zap className="text-orange-400 mr-4" size={24} />
                <h3 className="text-white text-xl font-semibold">Crafted for your favorite tools</h3>
              </div>
              <p className="text-slate-300 mb-6">
                Connect your tools. We're bringing the best. Many integrations, with more to come.
              </p>
              
              {/* Enhanced integrations grid */}
              <div className="space-y-4">
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
                  {/* GitHub */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">GitHub</span>
                    </div>
                  </div>
                  
                  {/* Slack */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52-2.523A2.528 2.528 0 0 1 5.042 10.12h2.52v2.522a2.528 2.528 0 0 1-2.52 2.523Zm0-6.58A2.528 2.528 0 0 1 2.522 6.062 2.528 2.528 0 0 1 5.042 3.54a2.528 2.528 0 0 1 2.52 2.522v2.523H5.042Zm6.58 0a2.528 2.528 0 0 1-2.522-2.523A2.528 2.528 0 0 1 11.622 3.54a2.528 2.528 0 0 1 2.522 2.522v2.523h-2.522Zm0 6.58a2.528 2.528 0 0 1 2.522 2.523 2.528 2.528 0 0 1-2.522 2.523H9.1v-2.523a2.528 2.528 0 0 1 2.522-2.523Z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">Slack</span>
                    </div>
                  </div>
                  
                  {/* Figma */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.015-4.49-4.491S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117v-6.038H8.148z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">Figma</span>
                    </div>
                  </div>
                  
                  {/* Notion */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466l1.823 1.447zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933l3.222-.187z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">Notion</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
                  {/* VS Code */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">VS Code</span>
                    </div>
                  </div>
                  
                  {/* Discord */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0190 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">Discord</span>
                    </div>
                  </div>
                  
                  {/* Asana */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.4c5.302 0 9.6 4.298 9.6 9.6s-4.298 9.6-9.6 9.6S2.4 17.302 2.4 12 6.698 2.4 12 2.4zm-3.6 6a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zm7.2 0a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM12 12.6a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">Asana</span>
                    </div>
                  </div>
                  
                  {/* Trello */}
                  <div className="group relative w-12 h-12 sm:w-14 sm:h-14 glass-effect rounded-xl flex items-center justify-center glow-card hover:scale-110 hover:glow-box transition-all duration-300 cursor-pointer">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21 0H3C1.343 0 0 1.343 0 3v18c0 1.657 1.343 3 3 3h18c1.657 0 3-1.343 3-3V3c0-1.657-1.343-3-3-3zM10.44 18.18c0 .795-.645 1.44-1.44 1.44H4.56c-.795 0-1.44-.646-1.44-1.44V5.82c0-.795.645-1.44 1.44-1.44H9c.795 0 1.44.645 1.44 1.44v12.36zm10.44-6c0 .795-.645 1.44-1.44 1.44H15c-.795 0-1.44-.645-1.44-1.44V5.82c0-.795.645-1.44 1.44-1.44h4.44c.795 0 1.44.645 1.44 1.44v6.36z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="text-xs text-slate-400 whitespace-nowrap">Trello</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-center pt-6 sm:pt-4">
                  <div className="inline-flex items-center space-x-2 glass-effect rounded-full px-3 py-2 sm:px-4 glow-card">
                    <div className="flex -space-x-1">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse-delay-1"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse-delay-2"></div>
                    </div>
                    <span className="text-slate-400 text-xs sm:text-sm">+50 more integrations</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glow-box rounded-2xl p-8 transform hover:scale-[1.01] transition-all duration-500">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Everything you need - all in one platform.
            </h3>
            <p className="text-slate-300">
              From prototyping to production - develop without switching tabs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glow-card rounded-xl p-6 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4 glow-box animate-scale-pulse">
                    <feature.icon className="text-white" size={16} />
                  </div>
                  <h4 className="text-white font-semibold">{feature.title}</h4>
                </div>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildSoftwareSection;