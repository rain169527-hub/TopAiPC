'use client'

import Link from 'next/link'
import { ArrowLeft, Headphones, MessageCircle, Mail } from 'lucide-react'

export default function SupportPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#0B0F17]">
      <section className="py-16 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical Support
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            24/7 expert support to keep your AI infrastructure running smoothly
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Headphones className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">24/7 Phone Support</h3>
              <p className="text-gray-400">Round-the-clock technical assistance</p>
            </div>
            
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <MessageCircle className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
              <p className="text-gray-400">Instant messaging with our experts</p>
            </div>
            
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Mail className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Email Support</h3>
              <p className="text-gray-400">Detailed responses within 24 hours</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}