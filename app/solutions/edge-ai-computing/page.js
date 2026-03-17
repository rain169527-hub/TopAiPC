import Link from 'next/link'
import { ArrowLeft, Check, Globe, Zap, Shield } from 'lucide-react'

export const metadata = {
  title: 'Edge AI Computing | TopAiPC',
  description: 'Deploy AI models at the edge for real-time inference and low-latency applications',
}

const features = [
  'Low Latency - Process data locally without cloud round-trips',
  'Offline Capable - Continue operating without internet connection',
  'Energy Efficient - Optimized power consumption for edge deployments',
  'Compact Design - Small form factor for space-constrained environments',
  'Rugged Build - Industrial-grade components for harsh environments',
  'Remote Management - Monitor and update devices remotely',
]

const specs = [
  { title: 'GPU Options', value: 'NVIDIA Jetson / RTX A2000' },
  { title: 'CPU Options', value: 'Intel Core i7 / i9' },
  { title: 'Memory', value: '32GB - 128GB DDR5' },
  { title: 'Storage', value: '512GB - 4TB NVMe SSD' },
  { title: 'Power Consumption', value: '65W - 150W' },
]

export default function EdgeAIComputingPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/solutions" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Solutions
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Edge AI <span className="text-gradient">Computing</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Deploy AI models at the edge for real-time inference and 
                low-latency applications. Perfect for IoT, robotics, and industrial use cases.
              </p>
              <Link
                href="/contact"
                className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
              >
                Get Started
              </Link>
            </div>

            <div className="bg-card border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.map((spec, index) => (
              <div key={index} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{spec.title}</h3>
                <p className="text-gray-400">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Common Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Zap className="w-8 h-8 text-green-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Industrial Vision</h3>
              <p className="text-gray-400">Real-time quality control and inspection</p>
            </div>
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Globe className="w-8 h-8 text-teal-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Smart Retail</h3>
              <p className="text-gray-400">Customer analytics and inventory management</p>
            </div>
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Shield className="w-8 h-8 text-green-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Security Systems</h3>
              <p className="text-gray-400">AI-powered surveillance and threat detection</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Deploy Edge AI?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Contact our team for a custom quote tailored to your needs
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