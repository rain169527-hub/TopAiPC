'use client'

import { Brain, Microscope, Factory, Palette, Building } from 'lucide-react'

const useCases = [
  {
    icon: Brain,
    title: 'AI Startups',
    description: 'Rapid prototyping and model development without cloud dependencies',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Microscope,
    title: 'Research Labs',
    description: 'High-performance computing for scientific AI research',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Factory,
    title: 'Industrial Vision',
    description: 'Edge AI for quality control and automated inspection',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Palette,
    title: 'Creative Studios',
    description: 'AI-powered content generation and video processing',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: Building,
    title: 'Enterprise AI Teams',
    description: 'Scalable infrastructure for production AI deployments',
    color: 'from-indigo-500 to-blue-500',
  },
]

export default function UseCases() {
  return (
    <section className="py-24 bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Industries We <span className="text-gradient">Serve</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Trusted by AI teams across diverse sectors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={useCase.title}
              className="card-hover bg-card border border-gray-800 rounded-xl p-6"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${useCase.color} rounded-lg flex items-center justify-center mb-4`}>
                <useCase.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{useCase.title}</h3>
              <p className="text-gray-400">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}