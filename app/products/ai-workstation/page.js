'use client'

import Link from 'next/link'
import ProductHero from '@/components/ProductHero'
import { ArrowLeft } from 'lucide-react'

export default function AiWorkstationPage() {
  return (
    <div className="pt-20 min-h-screen">
      <ProductHero productKey="ai-workstation" />

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>

          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-bold text-white mb-6">Why Choose AI Workstation?</h2>
            <p className="text-gray-300 mb-8">
              Our AI Workstation series delivers exceptional performance for AI development, model training, and machine learning workloads. 
              Ideal for data scientists, researchers, and AI engineers requiring powerful local computing resources.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Key Benefits</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Multi-GPU support for accelerated training
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Up to 128GB DDR5 memory
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Enterprise-grade reliability
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Custom configuration available
                  </li>
                </ul>
              </div>

              <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Ideal For</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    AI model development and training
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Deep learning research
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Computer vision applications
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Natural language processing
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}