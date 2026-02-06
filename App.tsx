import React, { useState, useEffect, useRef } from 'react';
import { Settings, Play, Download, MessageCircle, Heart, Cpu, Palette, Box } from 'lucide-react';
import MockDesktop from './components/MockDesktop';
import TerminalWindow from './components/TerminalWindow';
import { OsConfig, ChatMessage, DistroBase, DesktopEnv, ColorScheme } from './types';
import { generateInstallScript, generateConkyConfig, generatePlymouthThemeDesc, chatWithKittyHelper } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<OsConfig>({
    distro: 'Ubuntu',
    desktopEnv: 'XFCE',
    colorScheme: 'Classic Pink',
    kernelName: 'HelloKittyOS',
    includeOffice: true,
    includeGames: true,
    useWayland: false,
  });

  const [activeTab, setActiveTab] = useState<'design' | 'script' | 'chat'>('design');
  const [scriptContent, setScriptContent] = useState<string>('# Click "Generate" to build your OS script...');
  const [conkyContent, setConkyContent] = useState<string>('');
  const [plymouthDesc, setPlymouthDesc] = useState<string>('Loading concept...');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Chat State
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
      { role: 'model', text: "Hi! I'm KittyBot. I can help you build your dream Linux distro! Ask me anything about kernels, drivers, or icon packs! (◕‿◕)", timestamp: Date.now() }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initial load
  useEffect(() => {
    generatePlymouthThemeDesc().then(setPlymouthDesc);
    generateConkyConfig(config.colorScheme).then(setConkyContent);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  useEffect(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setActiveTab('script');
    
    // Parallel generation for speed
    const [script, conky] = await Promise.all([
        generateInstallScript(config),
        generateConkyConfig(config.colorScheme)
    ]);
    
    setScriptContent(script);
    setConkyContent(conky);
    setIsGenerating(false);
  };

  const handleSendMessage = async () => {
      if (!chatInput.trim()) return;
      
      const userMsg: ChatMessage = { role: 'user', text: chatInput, timestamp: Date.now() };
      setChatHistory(prev => [...prev, userMsg]);
      setChatInput('');

      // Format history for Gemini
      const apiHistory = chatHistory.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
      }));

      const responseText = await chatWithKittyHelper(apiHistory, userMsg.text);
      
      setChatHistory(prev => [...prev, {
          role: 'model',
          text: responseText,
          timestamp: Date.now()
      }]);
  };

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 flex flex-col md:flex-row font-sans overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-white border-r border-pink-200 flex flex-col shadow-lg z-30">
        <div className="p-6 border-b border-pink-100 flex items-center gap-3">
            <div className="bg-pink-500 p-2 rounded-xl shadow-lg">
                <Heart className="text-white fill-current animate-pulse" />
            </div>
            <div>
                <h1 className="text-xl font-bold text-pink-600 tracking-tight">KittyArchitect</h1>
                <p className="text-xs text-gray-500">Distro Builder v1.0</p>
            </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Core System</h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                        <Box size={14} className="text-pink-500"/> Base Distro
                    </label>
                    <select 
                        value={config.distro}
                        onChange={(e) => setConfig({...config, distro: e.target.value as DistroBase})}
                        className="w-full p-2 bg-pink-50 border border-pink-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                    >
                        <option value="Ubuntu">Ubuntu (Debian-based)</option>
                        <option value="Linux Mint">Linux Mint (Beginner)</option>
                        <option value="Arch">Arch Linux (Advanced)</option>
                        <option value="LFS">Linux From Scratch (Insane)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                        <Cpu size={14} className="text-pink-500"/> Desktop Environment
                    </label>
                    <select 
                        value={config.desktopEnv}
                        onChange={(e) => setConfig({...config, desktopEnv: e.target.value as DesktopEnv})}
                        className="w-full p-2 bg-pink-50 border border-pink-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                    >
                        <option value="XFCE">XFCE (Lightweight)</option>
                        <option value="Cinnamon">Cinnamon (Windows-like)</option>
                        <option value="KDE Plasma">KDE Plasma (Customizable)</option>
                        <option value="Hyprland">Hyprland (Tiling/Anime)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                        <Palette size={14} className="text-pink-500"/> Aesthetic
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                        {['Classic Pink', 'Pastel Goth', 'Strawberry Red'].map((c) => (
                             <button
                                key={c}
                                onClick={() => setConfig({...config, colorScheme: c as ColorScheme})}
                                className={`h-8 rounded-md text-xs font-bold transition-all ${config.colorScheme === c ? 'ring-2 ring-pink-500 scale-105' : 'opacity-70 hover:opacity-100'}`}
                                style={{
                                    backgroundColor: c === 'Classic Pink' ? '#fce7f3' : c === 'Pastel Goth' ? '#e9d5ff' : '#fecaca',
                                    color: '#444'
                                }}
                             >
                                 {c.split(' ')[0]}
                             </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4 border-t border-pink-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Hostname (Kernel)</label>
                    <input 
                        type="text" 
                        value={config.kernelName}
                        onChange={(e) => setConfig({...config, kernelName: e.target.value})}
                        className="w-full p-2 bg-white border border-pink-200 rounded-lg text-sm"
                    />
                </div>

                 <div className="pt-2">
                    <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                        <input 
                            type="checkbox" 
                            checked={config.includeGames}
                            onChange={(e) => setConfig({...config, includeGames: e.target.checked})}
                            className="accent-pink-500"
                        />
                        <span>Include Cute Games</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer mt-2">
                        <input 
                            type="checkbox" 
                            checked={config.useWayland}
                            onChange={(e) => setConfig({...config, useWayland: e.target.checked})}
                            className="accent-pink-500"
                        />
                        <span>Use Wayland (Experimental)</span>
                    </label>
                </div>
            </div>
        </div>

        <div className="p-4 border-t border-pink-200 bg-pink-50">
            <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isGenerating ? (
                    <span className="animate-spin">✿</span> 
                ) : (
                    <Play size={18} fill="currentColor" />
                )}
                {isGenerating ? 'Compiling Cuteness...' : 'Build Distro'}
            </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-[100vh]">
        {/* Top Navigation Tabs */}
        <header className="h-16 bg-white border-b border-pink-100 flex items-center px-6 justify-between">
            <div className="flex bg-pink-50 p-1 rounded-lg">
                <button 
                    onClick={() => setActiveTab('design')}
                    className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors flex items-center gap-2 ${activeTab === 'design' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500 hover:text-pink-400'}`}
                >
                    <Settings size={14} /> Design
                </button>
                <button 
                    onClick={() => setActiveTab('script')}
                    className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors flex items-center gap-2 ${activeTab === 'script' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500 hover:text-pink-400'}`}
                >
                    <Download size={14} /> Install Script
                </button>
                 <button 
                    onClick={() => setActiveTab('chat')}
                    className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors flex items-center gap-2 ${activeTab === 'chat' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500 hover:text-pink-400'}`}
                >
                    <MessageCircle size={14} /> Ask KittyBot
                </button>
            </div>
            
            <div className="hidden md:block text-xs text-pink-400 font-medium">
                Target: {config.distro} / {config.desktopEnv}
            </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 bg-gray-100 p-4 md:p-8 overflow-hidden relative">
            
            {/* Design View */}
            <div className={`absolute inset-0 p-4 md:p-8 transition-opacity duration-300 ${activeTab === 'design' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                <div className="w-full h-full max-w-5xl mx-auto flex flex-col gap-6">
                    <div className="flex-1">
                        <MockDesktop config={config} conkyConfig={conkyContent} />
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-pink-100 flex gap-4 text-sm text-gray-600">
                        <div className="flex-1">
                            <strong className="block text-pink-500 mb-1">Plymouth Boot Splash Concept</strong>
                            <p className="italic">{plymouthDesc}</p>
                        </div>
                        <div className="w-px bg-pink-100"></div>
                        <div className="flex-1">
                            <strong className="block text-pink-500 mb-1">Kernel Flags</strong>
                            <code className="bg-gray-100 px-2 py-1 rounded text-xs">quiet splash loglevel=3 logo.nologo hostname={config.kernelName}</code>
                        </div>
                    </div>
                </div>
            </div>

            {/* Script View */}
            <div className={`absolute inset-0 p-4 md:p-8 transition-opacity duration-300 ${activeTab === 'script' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                 <div className="w-full h-full max-w-4xl mx-auto">
                    <TerminalWindow content={scriptContent} title={`install_${config.distro.toLowerCase()}_kitty.sh`} />
                 </div>
            </div>

             {/* Chat View */}
             <div className={`absolute inset-0 p-4 md:p-8 transition-opacity duration-300 ${activeTab === 'chat' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                 <div className="w-full h-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden border border-pink-200">
                    <div className="bg-pink-500 p-4 text-white font-bold flex items-center gap-2">
                        <div className="bg-white p-1 rounded-full">
                            <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=Kitty&backgroundColor=ffdfbf" alt="avatar" className="w-6 h-6 rounded-full"/>
                        </div>
                        KittyBot Support
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto bg-pink-50 space-y-4">
                        {chatHistory.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-pink-500 text-white rounded-tr-none' : 'bg-white text-gray-700 border border-pink-100 rounded-tl-none shadow-sm'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={chatEndRef}></div>
                    </div>
                    <div className="p-4 bg-white border-t border-pink-100">
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Ask how to compile a pink kernel..."
                                className="flex-1 p-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-pink-400 text-sm"
                            />
                            <button 
                                onClick={handleSendMessage}
                                className="bg-pink-500 text-white p-2 rounded-lg hover:bg-pink-600 transition-colors"
                            >
                                <Play size={16} fill="white" />
                            </button>
                        </div>
                    </div>
                 </div>
            </div>

        </div>
      </main>
    </div>
  );
};

export default App;