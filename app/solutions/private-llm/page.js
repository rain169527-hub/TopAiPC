import Link from 'next/link'
import { ArrowLeft, Check, Shield, Server, Cpu } from 'lucide-react'

export const metadata = {
  title: 'Private LLM Deployment | TopAiPC',
  description: 'Deploy large language models on your own infrastructure with complete data privacy',
}

const features = [
  'Complete Data Privacy - Your data never leaves your infrastructure',
  'Custom Model Fine-tuning - Train models on your proprietary data',
  'Cost Effective - No recurring cloud GPU rental fees',
  'Full Control - Customize and optimize for your specific use case',
  'Compliance Ready - Meet GDPR, HIPAA, and other regulatory requirements',
  '24/7 Support - Dedicated technical support team',
]

const specs = [
  { title: 'GPU Options', value: 'NVIDIA RTX 4090 / A6000 / H100' },
  { title: 'VRAM', value: '24GB - 80GB per GPU' },
  { title: 'Memory', value: '128GB - 2TB DDR5' },
  { title: 'Storage', value: '2TB - 32TB NVMe SSD' },
  { title: 'Supported Models', value: 'Llama, Mistral, Falcon, Custom' },
]

export default function PrivateLLMPage() {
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
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Private LLM <span className="text-gradient">Deployment</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Deploy large language models on your own infrastructure with complete 
                data privacy and control. No cloud dependencies, no data leaks.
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

      {/* CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Deploy Your Private LLM?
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