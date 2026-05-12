import { Code, Users, Building2, Rocket } from 'lucide-react'

const Solutions = () => {
  const solutions = [
    {
      icon: Code,
      title: 'Individual Developers',
      description: 'Ship features faster with AI-powered Git workflows. Focus on coding while BD Claw handles the busywork.',
      benefits: [
        '10x faster commit messages',
        'Automated branch management',
        'Smart conflict resolution',
        'Local LLM privacy',
      ],
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Users,
      title: 'Development Teams',
      description: 'Standardize Git practices across your team. Ensure consistent commit history and PR quality.',
      benefits: [
        'Team-wide best practices',
        'PR review automation',
        'Onboarding acceleration',
        'Knowledge sharing',
      ],
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: Building2,
      title: 'Enterprises',
      description: 'Deploy AI assistance without compromising security. Keep all code and data on-premises.',
      benefits: [
        'Air-gapped deployment',
        'Custom LLM integration',
        'Audit trails & compliance',
        'Enterprise support',
      ],
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      icon: Rocket,
      title: 'Open Source Projects',
      description: 'Maintain high-quality repositories with automated contribution management and reviewer assistance.',
      benefits: [
        'PR triage automation',
        'Contributor onboarding',
        'Issue management',
        'Documentation updates',
      ],
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
  ]

  return (
    <section id="solutions" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Built for <span className="gradient-text">every developer</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            From solo developers to enterprise teams, BD Claw adapts to your workflow and scales with your needs.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={solution.title}
              className="group p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all duration-300 hover:shadow-xl animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${solution.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <solution.icon className={`w-7 h-7 ${solution.color}`} />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">{solution.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {solution.description}
              </p>
              <ul className="space-y-3">
                {solution.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span className="text-sm font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Solutions
