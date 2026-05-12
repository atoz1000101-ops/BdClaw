import { Check, Star } from 'lucide-react'

const Pricing = () => {
  const plans = [
    {
      name: 'Open Source',
      price: 'Free',
      period: 'forever',
      description: 'Perfect for individual developers and small teams',
      features: [
        'Full BD Claw CLI access',
        'Local LLM support (Ollama, LM Studio)',
        'Git integration & automation',
        'Community support',
        'Regular updates',
        'MIT License',
      ],
      cta: 'Install Now',
      ctaLink: '#hero',
      popular: false,
    },
    {
      name: 'Cloud Pro',
      price: '$9',
      period: '/month',
      description: 'For professionals who want cloud sync and premium features',
      features: [
        'Everything in Open Source',
        'Cloud model API access',
        'Cross-device sync',
        'Priority support',
        'Advanced analytics',
        'Custom workflows',
        'Team collaboration tools',
        'Early access to features',
      ],
      cta: 'Start Free Trial',
      ctaLink: '#',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For organizations with specific security and compliance needs',
      features: [
        'Everything in Cloud Pro',
        'On-premises deployment',
        'Custom LLM integration',
        'SSO & SAML',
        'Audit logs & compliance',
        'Dedicated support',
        'SLA guarantees',
        'Custom training',
      ],
      cta: 'Contact Sales',
      ctaLink: '#',
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Simple, transparent <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Start free with our open-source version. Upgrade when you need more power and flexibility.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-3xl border transition-all duration-300 animate-slide-up ${
                plan.popular
                  ? 'bg-primary/5 border-primary/50 shadow-xl shadow-primary/10 scale-105'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary/50'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-primary text-white text-sm font-semibold">
                    <Star className="w-4 h-4 fill-white" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display font-bold text-2xl mb-2">{plan.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-bold text-5xl">{plan.price}</span>
                  {plan.period && (
                    <span className="text-slate-500 dark:text-slate-400">{plan.period}</span>
                  )}
                </div>
              </div>

              <a
                href={plan.ctaLink}
                className={`block w-full py-3 px-6 rounded-full text-center font-semibold mb-8 transition-all ${
                  plan.popular
                    ? 'bg-primary hover:bg-orange-600 text-white btn-primary'
                    : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-16">
          <p className="text-slate-600 dark:text-slate-400">
            Have questions?{' '}
            <a href="#" className="text-primary font-semibold hover:underline">
              Check our FAQ
            </a>{' '}
            or{' '}
            <a href="#" className="text-primary font-semibold hover:underline">
              contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Pricing
