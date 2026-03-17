import Link from 'next/link'
import { Brain, Microscope, Factory, Palette, Building, ArrowRight } from 'lucide-react'

const solutions = [
  {
    icon: Brain,
    title: 'AI Startups',
    description: 'Rapid prototyping and model development without cloud dependencies',
    features: ['Fast Deployment', 'Cost Effective', 'Scalable Architecture'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Microscope,
    title: 'Research Labs',
    description: 'High-performance computing for scientific AI research',
    features: ['Multi-GPU Clusters', 'High Memory Capacity', 'Research Support'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Factory,
    title: 'Industrial Vision',
    description: 'Edge AI for quality control and automated inspection',
    features: ['Edge Deployment', 'Real-time Processing', 'Rugged Design'],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Palette,
    title: 'Creative Studios',
    description: 'AI-powered content generation and video processing',
    features: ['GPU Acceleration', 'Large Storage', 'Fast Rendering'],
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: Building,
    title: 'Enterprise AI Teams',
    description: 'Scalable infrastructure for production AI deployments',
    features: ['24/7 Support', 'Enterprise SLA', 'Custom Integration'],
    color: 'from-indigo-500 to-blue-500',
  },
]

export const metadata = {
  title: 'Solutions | TopAiPC',
  description: 'AI infrastructure solutions for every industry and use case',
}

export default function SolutionsPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Industry <span className="text-gradient">Solutions</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Tailored AI infrastructure for every use case
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution) => (
              <div
                key={solution.title}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-6"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${solution.color} rounded-lg flex items-center justify-center mb-4`}>
                  <solution.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{solution.title}</h3>
                <p className="text-gray-400 mb-4">{solution.description}</p>
                <ul className="space-y-2 mb-6">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-300 text-sm">
                      <span className="w-1.5 h-1.5 bg-gradient-accent rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="text-gradient font-semibold flex items-center hover:opacity-80 transition-opacity"
                >
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Our team can design a tailored AI infrastructure for your specific needs
          </p>
          <Link
            href="/contact"
            className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  )
}