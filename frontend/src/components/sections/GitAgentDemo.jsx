import { motion } from 'framer-motion';
import Terminal from '../ui/Terminal';
import SectionHeader from '../ui/SectionHeader';
import { fadeInUp, staggerContainer } from '../../lib/animationVariants';

export default function GitAgentDemo() {
  return (
    <section id="git-agent-demo" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="See It In Action"
          title="Watch BD Claw work"
          subtitle="Real-time terminal interaction with natural language Git commands"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp} className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Natural Language Git Commands
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Just tell BD Claw what you want to do in plain English. It understands
              context, analyzes your repository, and executes the right Git commands.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: '💬',
                  title: 'Speak Naturally',
                  desc: '"Create a feature branch for authentication"',
                },
                {
                  icon: '🧠',
                  title: 'Context Aware',
                  desc: 'Understands your codebase and Git history',
                },
                {
                  icon: '⚡',
                  title: 'Instant Execution',
                  desc: 'Runs commands safely with your confirmation',
                },
                {
                  icon: '📝',
                  title: 'Smart Commits',
                  desc: 'Generates meaningful commit messages',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Terminal />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
