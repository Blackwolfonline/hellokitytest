import React from 'react';
import { OsConfig } from '../types';
import { Terminal, Heart, Image, Folder, Wifi, Volume2, Battery, Cpu } from 'lucide-react';

interface MockDesktopProps {
  config: OsConfig;
  conkyConfig: string;
}

const MockDesktop: React.FC<MockDesktopProps> = ({ config, conkyConfig }) => {
  const getWallpaper = () => {
    switch (config.colorScheme) {
      case 'Classic Pink': return 'bg-pink-200';
      case 'Pastel Goth': return 'bg-purple-900';
      case 'Strawberry Red': return 'bg-red-200';
      default: return 'bg-pink-200';
    }
  };

  const getAccent = () => {
     switch (config.colorScheme) {
      case 'Classic Pink': return 'bg-pink-500';
      case 'Pastel Goth': return 'bg-purple-500';
      case 'Strawberry Red': return 'bg-red-500';
      default: return 'bg-pink-500';
    }
  }

  return (
    <div className={`w-full h-full rounded-xl overflow-hidden shadow-2xl relative flex flex-col ${getWallpaper()} transition-colors duration-500`}>
      {/* Wallpaper Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle, #fff 10%, transparent 10%)',
          backgroundSize: '20px 20px'
      }}></div>

      {/* Desktop Area */}
      <div className="flex-1 p-4 relative z-10 font-sans">
        
        {/* Desktop Icons */}
        <div className="flex flex-col gap-4 w-24">
            <div className="flex flex-col items-center group cursor-pointer">
                <div className={`${getAccent()} p-3 rounded-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                    <Folder className="text-white w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1 bg-white/50 px-2 rounded-full">My Files</span>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
                <div className={`${getAccent()} p-3 rounded-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                    <Terminal className="text-white w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-1 bg-white/50 px-2 rounded-full">Term-kitty</span>
            </div>
        </div>

        {/* Conky Widget */}
        <div className="absolute top-8 right-8 w-64 bg-white/40 backdrop-blur-md rounded-xl p-4 border border-white/50 shadow-sm text-xs font-mono text-gray-800 whitespace-pre-wrap overflow-hidden h-48">
             <div className="font-bold border-b border-gray-400/30 pb-1 mb-2 flex items-center gap-2">
                <Cpu size={12} /> System Monitor
             </div>
             {conkyConfig ? conkyConfig.substring(0, 150) + "..." : "Loading config..."}
        </div>

        {/* Active Window */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-white rounded-lg shadow-xl overflow-hidden border-2 border-pink-300">
            <div className={`h-8 ${getAccent()} flex items-center justify-between px-3`}>
                <span className="text-white font-bold text-sm">Welcome to {config.kernelName}</span>
                <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                    <div className="w-3 h-3 rounded-full bg-green-300"></div>
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                </div>
            </div>
            <div className="p-6 text-center text-gray-600">
                <p className="mb-4">Hello Kitty OS v1.0 initialized!</p>
                <div className="text-6xl mb-4 animate-bounce">🐱</div>
                <button className={`px-4 py-2 ${getAccent()} text-white rounded-full text-sm font-bold shadow-md hover:opacity-90`}>
                    Purrfect!
                </button>
            </div>
        </div>
      </div>

      {/* Taskbar / Panel */}
      <div className={`h-12 bg-white/80 backdrop-blur-md border-t border-pink-200 flex items-center px-4 justify-between z-20`}>
        <div className="flex items-center gap-4">
            <button className={`${getAccent()} p-2 rounded-full text-white hover:rotate-12 transition-transform shadow-md`}>
                <Heart size={20} fill="white" />
            </button>
            <div className="flex gap-2">
                 <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300">
                    <Terminal size={16} className="text-gray-600" />
                 </div>
                 <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300">
                    <Image size={16} className="text-gray-600" />
                 </div>
            </div>
        </div>

        <div className="flex items-center gap-3 text-gray-600 text-sm font-bold bg-white/50 px-3 py-1 rounded-full">
            <Wifi size={14} />
            <Volume2 size={14} />
            <Battery size={14} />
            <span>12:34 PM</span>
        </div>
      </div>
    </div>
  );
};

export default MockDesktop;