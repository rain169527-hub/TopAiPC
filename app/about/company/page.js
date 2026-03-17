import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Our Company | TopAiPC',
  description: 'Learn about TopAiPC mission, vision, and values',
}

const values = [
  {
    title: 'Innovation',
    description: 'Pushing the boundaries of AI infrastructure technology',
  },
  {
    title: 'Quality',
    description: 'Enterprise-grade hardware built to last',
  },
  {
    title: 'Support',
    description: '24/7 dedicated support for all our clients',
  },
  {
    title: 'Trust',
    description: 'Transparent partnerships with long-term focus',
  },
]

export default function CompanyPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/about" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to About
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-gradient">Company</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mb-12">
            TopAiPC is dedicated to providing enterprise-grade AI infrastructure 
            solutions for businesses of all sizes.
          </p>

          {/* Mission */}
          <div className="bg-card border border-gray-800 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-gray-300 text-lg">
              To democratize AI infrastructure by making high-performance computing 
              accessible, affordable, and scalable for every business. We believe 
              that every organization should have the tools to leverage AI technology 
              without the complexity and cost of cloud dependencies.
            </p>
          </div>

          {/* Values */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value) => (
                <div key={value.title} className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href="/contact"
              className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
            >
              Work With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}