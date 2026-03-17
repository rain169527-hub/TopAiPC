'use client'

import { Cloud, Shield, Cpu, Server } from 'lucide-react'

const problems = [
  {
    icon: Cloud,
    title: 'High Cloud AI Costs',
    description: 'Cloud GPU rentals can cost 3-5x more than owning hardware over 2 years',
    stat: '300%+ Higher Cost',
  },
  {
    icon: Shield,
    title: 'Data Privacy Risks',
    description: 'Sensitive data leaves your infrastructure when using cloud services',
    stat: '100% Local Control',
  },
  {
    icon: Cpu,
    title: 'GPU Resource Limitations',
    description: 'Cloud GPU availability fluctuates, causing project delays',
    stat: 'Dedicated Resources',
  },
  {
    icon: Server,
    title: 'Local LLM Deployment',
    description: 'Running large language models locally requires specialized hardware',
    stat: 'Optimized Hardware',
  },
]

export default function ProblemCards() {
  return (
    <section className="py-24 bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-gradient">Local AI Infrastructure</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Address the critical challenges facing AI teams today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className="card-hover bg-card border border-gray-800 rounded-xl p-6"
            >
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-4">
                <problem.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{problem.title}</h3>
              <p className="text-gray-400 mb-4">{problem.description}</p>
              <div className="text-gradient font-bold">{problem.stat}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}