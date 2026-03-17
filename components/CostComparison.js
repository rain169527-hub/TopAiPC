'use client'

import { Check, X } from 'lucide-react'

const comparisonData = [
  { feature: 'Initial Investment', cloud: '$0', local: '$15,000 - $50,000' },
  { feature: 'Monthly Cost', cloud: '$2,000 - $10,000', local: '$100 - $300 (electricity)' },
  { feature: '2-Year Total Cost', cloud: '$48,000 - $240,000', local: '$17,400 - $53,600' },
  { feature: 'Data Privacy', cloud: <X className="w-5 h-5 text-red-500" />, local: <Check className="w-5 h-5 text-green-500" /> },
  { feature: 'GPU Availability', cloud: <X className="w-5 h-5 text-red-500" />, local: <Check className="w-5 h-5 text-green-500" /> },
  { feature: 'Customization', cloud: <X className="w-5 h-5 text-red-500" />, local: <Check className="w-5 h-5 text-green-500" /> },
  { feature: 'Long-term Savings', cloud: <X className="w-5 h-5 text-red-500" />, local: <Check className="w-5 h-5 text-green-500" /> },
]

export default function CostComparison() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cloud vs <span className="text-gradient">Local AI</span> Cost Comparison
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how local infrastructure saves you money over time
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full bg-[#0B0F17] border border-gray-800 rounded-xl">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="px-6 py-4 text-left text-gray-400 font-medium">Feature</th>
                <th className="px-6 py-4 text-center text-gray-400 font-medium">Cloud GPU</th>
                <th className="px-6 py-4 text-center text-gradient font-semibold">Local AI System</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr
                  key={row.feature}
                  className="border-b border-gray-800 last:border-0"
                >
                  <td className="px-6 py-4 text-white">{row.feature}</td>
                  <td className="px-6 py-4 text-center text-gray-400">{row.cloud}</td>
                  <td className="px-6 py-4 text-center text-white font-medium">{row.local}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 节省高亮 */}
        <div className="mt-12 bg-gradient-accent rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">
            Save Up to 70% Over 2 Years
          </h3>
          <p className="text-white/80">
            Local AI infrastructure pays for itself within 12-18 months for most workloads
          </p>
        </div>
      </div>
    </section>
  )
}