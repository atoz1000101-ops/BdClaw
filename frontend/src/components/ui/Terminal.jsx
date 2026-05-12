import { useState, useEffect } from 'react';
import { cn } from '../../utils/cn';

const terminalLines = [
  { type: 'command', text: '$ bd-claw init' },
  { type: 'output', text: '🦞 BD Claw v1.0.0 - Initializing...' },
  { type: 'success', text: '✓ Connected to local LLM (Ollama - Llama 3)' },
  { type: 'command', text: '$ bd-claw "create feature branch for auth"' },
  { type: 'output', text: '📝 Analyzing repository structure...' },
  { type: 'output', text: '🔍 Understanding current branch: main' },
  { type: 'success', text: '✓ Created branch: feature/authentication-system' },
  { type: 'command', text: '$ bd-claw "commit changes with message"' },
  { type: 'output', text: '📊 Staging 3 files...' },
  { type: 'output', text: '✍️  Generating commit message...' },
  { type: 'success', text: '✓ Committed: "feat: add JWT authentication with refresh tokens"' },
];

export default function Terminal({ className, autoPlay = true }) {
  const [lines, setLines] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) {
      setLines(terminalLines);
      return;
    }

    if (currentIndex < terminalLines.length) {
      const timer = setTimeout(() => {
        setLines((prev) => [...prev, terminalLines[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, 800);

      return () => clearTimeout(timer);
    } else if (lines.length === terminalLines.length) {
      // Reset after delay
      const resetTimer = setTimeout(() => {
        setLines([]);
        setCurrentIndex(0);
      }, 3000);

      return () => clearTimeout(resetTimer);
    }
  }, [currentIndex, autoPlay, lines.length]);

  const getLineColor = (type) => {
    switch (type) {
      case 'command':
        return 'text-orange-400';
      case 'success':
        return 'text-green-400';
      case 'output':
      default:
        return 'text-gray-300';
    }
  };

  return (
    <div
      className={cn(
        'bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700',
        className
      )}
    >
      {/* Terminal Header */}
      <div className="flex items-center px-4 py-3 bg-gray-800 border-b border-gray-700">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-1 text-center">
          <span className="text-gray-400 text-sm font-mono">bd-claw — zsh</span>
        </div>
        <div className="w-16"></div>
      </div>

      {/* Terminal Content */}
      <div className="p-4 font-mono text-sm min-h-[280px] max-h-[280px] overflow-y-auto">
        {lines.map((line, index) => (
          <div
            key={index}
            className={`mb-2 ${getLineColor(line.type)} animate-fadeIn`}
          >
            {line.text}
          </div>
        ))}
        {currentIndex < terminalLines.length && (
          <div className="flex items-center text-gray-400">
            <span>$ </span>
            <span className="w-2 h-4 ml-1 bg-orange-400 animate-pulse"></span>
          </div>
        )}
      </div>
    </div>
  );
}
