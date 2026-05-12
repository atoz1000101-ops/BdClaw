import { Download, Github, Terminal, Shield, Zap } from 'lucide-react'

const Hero = () => {
  return (
    <section id="hero" className="pt-32 md:pt-40 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16 animate-fade-in">
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
            Think fast,<br />
            <span className="gradient-text">git faster</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            The terminal-native AI coding agent. Runs 100% locally. Deep Git integration. Zero data leaks.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button className="btn-primary flex items-center gap-3 px-8 py-4 bg-primary hover:bg-orange-600 text-white rounded-full font-semibold text-lg">
              <Download className="w-5 h-5" />
              Install in 8 seconds
            </button>
            <a
              href="https://github.com/your-org/bdclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-3 px-8 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full font-semibold text-lg"
            >
              <Github className="w-5 h-5" />
              Open on GitHub
            </a>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span>Works with any local LLM</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              <span>Terminal + VS Code + JetBrains</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Privacy-first</span>
            </div>
          </div>
        </div>

        {/* Terminal Preview */}
        <div className="max-w-4xl mx-auto animate-slide-up">
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
              <span className="ml-4 text-xs text-slate-400">bdclaw — terminal</span>
            </div>
            <div className="terminal-body">
              <div className="mb-3">
                <span className="terminal-prompt">$</span>
                <span className="terminal-command ml-2">curl -fsSL https://bdclaw.dev/install.sh | bash</span>
              </div>
              <div className="terminal-output mb-3">
                ⠋ Downloading BD Claw...<br />
                ⠙ Installing dependencies...<br />
                ⠹ Setting up Git integration...<br />
                <span className="terminal-success">✓ BD Claw installed successfully!</span>
              </div>
              <div className="mb-3">
                <span className="terminal-prompt">$</span>
                <span className="terminal-command ml-2">bdclaw init</span>
              </div>
              <div className="terminal-output mb-3">
                🦞 BD Claw v1.0.0 initialized<br />
                📁 Project: ~/projects/my-app<br />
                🤖 Model: ollama/llama3.2 (local)<br />
                🔒 Privacy mode: enabled<br />
                <br />
                <span className="terminal-success">Ready! Type "bdclaw help" to get started.</span>
              </div>
              <div>
                <span className="terminal-prompt">$</span>
                <span className="terminal-command ml-2 animate-pulse">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
