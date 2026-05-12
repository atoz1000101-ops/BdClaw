import { Terminal, Cpu, GitBranch, Shield } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Terminal,
      title: 'Terminal-First Git Agent',
      description: 'Built for developers who live in the terminal. Natural language commands for all Git operations.',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Cpu,
      title: 'Local LLM Support',
      description: 'Run with Ollama, LM Studio, or any local LLM. No API keys, no cloud dependencies, complete control.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: GitBranch,
      title: 'Deep Git Integration',
      description: 'Smart commits, branch management, PR reviews, conflict resolution. BD Claw understands your workflow.',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      icon: Shield,
      title: 'Privacy-First & Open Source',
      description: 'Your code never leaves your machine. 100% open source, auditable, and built with security in mind.',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
  ]

  return (
    <section id="features" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Everything you need to{' '}
            <span className="gradient-text">ship faster</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            BD Claw combines the power of AI with deep Git integration to supercharge your development workflow.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
