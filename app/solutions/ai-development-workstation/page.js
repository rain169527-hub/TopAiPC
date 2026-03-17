import Link from 'next/link'
import { ArrowLeft, Check, Cpu, Zap, Monitor } from 'lucide-react'

export const metadata = {
  title: 'AI Development Workstation | TopAiPC',
  description: 'High-performance workstations designed for AI researchers and developers',
}

const features = [
  'Multi-GPU Support - Up to 4x NVIDIA RTX/H100 GPUs',
  'High Memory Capacity - Up to 2TB DDR5 RAM',
  'Fast Storage - Up to 32TB NVMe SSD',
  'Advanced Cooling - Optimized thermal management',
  'Professional Build - Enterprise-grade components',
  '3-Year Warranty - Full hardware support',
]

const specs = [
  { title: 'GPU Options', value: 'NVIDIA RTX 4090 / A6000 / H100' },
  { title: 'CPU Options', value: 'Intel Xeon / AMD Threadripper' },
  { title: 'Memory', value: '64GB - 2TB DDR5' },
  { title: 'Storage', value: '1TB - 32TB NVMe SSD' },
  { title: 'Power Supply', value: '1600W - 3000W 80+ Platinum' },
]

export default function AIDevelopmentWorkstationPage() {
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
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-6">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                AI Development <span className="text-gradient">Workstation</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                High-performance workstations designed for AI researchers and 
                developers. Built for machine learning, deep learning, and data science.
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
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Ideal For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Monitor className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Model Development</h3>
              <p className="text-gray-400">Train and fine-tune ML/DL models locally</p>
            </div>
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Zap className="w-8 h-8 text-red-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Fast Prototyping</h3>
              <p className="text-gray-400">Rapid iteration without cloud dependencies</p>
            </div>
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Cpu className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Data Science</h3>
              <p className="text-gray-400">Process large datasets with ease</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Build Your Workstation?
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