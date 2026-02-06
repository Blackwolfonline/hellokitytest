import React from 'react';

interface TerminalWindowProps {
  content: string;
  title?: string;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({ content, title = "setup.sh" }) => {
  return (
    <div className="w-full h-full bg-[#1e1e2e] rounded-lg overflow-hidden shadow-lg flex flex-col font-mono text-sm border border-pink-900">
      <div className="bg-[#2a2a3c] px-4 py-2 flex items-center justify-between border-b border-pink-900/30">
        <span className="text-pink-300 font-bold flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
            {title}
        </span>
        <span className="text-gray-500 text-xs">bash</span>
      </div>
      <div className="p-4 overflow-auto flex-1 scrollbar-hide">
        <pre className="text-pink-100 whitespace-pre-wrap">
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
};

export default TerminalWindow;