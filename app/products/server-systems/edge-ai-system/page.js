'use client'

import Link from 'next/link'
import ProductHero from '@/components/ProductHero'
import { ArrowLeft } from 'lucide-react'

export default function EdgeAiSystemPage() {
  return (
    <div className="pt-20 min-h-screen">
      <ProductHero productKey="edge-ai-system" />

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products/server-systems" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Server Systems
          </Link>

          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-bold text-white mb-6">Why Choose Edge AI System?</h2>
            <p className="text-gray-300 mb-8">
              Our Edge AI System delivers exceptional real-time inference performance in a compact, ruggedized form factor. 
              Ideal for edge deployments, IoT applications, and environments requiring low-latency AI processing.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Key Benefits</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Real-time edge inference
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Compact deployment
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Remote management
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 mt-2" />
                    Wide temperature operation
                  </li>
                </ul>
              </div>

              <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Ideal For</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Smart manufacturing
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Autonomous vehicles
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    Retail analytics
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2" />
                    IoT deployments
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