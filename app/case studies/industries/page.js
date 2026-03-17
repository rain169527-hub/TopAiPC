import Link from 'next/link'
import { ArrowLeft, Building2, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Case Studies by Industry | TopAiPC',
  description: 'Browse AI infrastructure case studies by industry',
}

const industries = [
  {
    name: 'Healthcare',
    slug: 'healthcare',
    description: 'Medical imaging, diagnostics, and healthcare AI systems',
    caseCount: 12,
    icon: '🏥',
  },
  {
    name: 'Finance',
    slug: 'finance',
    description: 'Fraud detection, risk analysis, and financial AI',
    caseCount: 8,
    icon: '💰',
  },
  {
    name: 'Research',
    slug: 'research',
    description: 'Scientific computing and academic research',
    caseCount: 15,
    icon: '🔬',
  },
  {
    name: 'Enterprise',
    slug: 'enterprise',
    description: 'Large-scale enterprise AI deployments',
    caseCount: 20,
    icon: '🏢',
  },
]

export default function IndustriesPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Case Studies
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cases by <span className="text-gradient">Industry</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Explore how different industries leverage AI infrastructure
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/case-studies/industries/${industry.slug}`}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{industry.icon}</span>
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                    {industry.caseCount} cases
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{industry.name}</h3>
                <p className="text-gray-400 mb-6">{industry.description}</p>
                <span className="text-gradient font-semibold flex items-center">
                  View Cases <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}