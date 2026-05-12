import { ArrowRight, CheckCircle } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Install BD Claw',
      description: 'One command to install. Works on macOS, Linux, and Windows.',
      command: 'curl -fsSL https://bdclaw.dev/install.sh | bash',
    },
    {
      number: '02',
      title: 'Connect Your LLM',
      description: 'Choose from Ollama, LM Studio, or any OpenAI-compatible API.',
      command: 'bdclaw config --model ollama/llama3.2',
    },
    {
      number: '03',
      title: 'Start Coding',
      description: 'Use natural language to commit, branch, review, and more.',
      command: 'bdclaw "commit all changes with descriptive message"',
    },
  ]

  const capabilities = [
    'Smart commit messages',
    'Branch management',
    'PR/MR creation & review',
    'Conflict resolution',
    'Code refactoring',
    'Test generation',
    'Documentation updates',
    'Git history queries',
  ]

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            How <span className="gradient-text">BD Claw</span> works
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Get started in minutes and supercharge your Git workflow with AI-powered assistance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display font-bold text-3xl text-primary/50 group-hover:text-primary transition-colors">
                    {step.number}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {step.description}
                    </p>
                    <div className="terminal-window inline-block">
                      <div className="terminal-body py-3 px-4 text-sm">
                        <span className="terminal-prompt">$</span>
                        <span className="terminal-command ml-2">{step.command}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Capabilities */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20">
            <h3 className="font-display font-bold text-2xl mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-primary" />
              What BD Claw Can Do
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{capability}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-primary/20">
              <a
                href="#features"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Explore all features
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
