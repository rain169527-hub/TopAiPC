import Link from 'next/link'
import { ArrowLeft, Headphones, Check, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Support Service | TopAiPC',
  description: '24/7 technical support for AI infrastructure',
}

export default function SupportPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/contact" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Contact
          </Link>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Headphones className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Technical <span className="text-gradient">Support</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl">
            24/7 expert support to keep your AI infrastructure running smoothly
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Support Options</h2>
              <ul className="space-y-4">
                {[
                  '24/7 phone and email support',
                  'Remote diagnostics and troubleshooting',
                  'On-site service (select regions)',
                  'Priority response for enterprise customers',
                  'Proactive monitoring and alerts',
                  'Regular system health reports',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">Need Help Now?</h3>
              <p className="text-gray-400 mb-6">
                Our support team is available 24/7 to assist with any issues.
              </p>
              <Link
                href="/contact"
                className="btn-gradient text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center"
              >
                Contact Support <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}