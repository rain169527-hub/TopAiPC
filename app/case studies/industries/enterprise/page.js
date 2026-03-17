import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Enterprise Case Studies | TopAiPC',
  description: 'Enterprise AI infrastructure case studies',
}

const cases = [
  {
    slug: 'enterprise-ai-cluster',
    title: 'Fortune 500 AI Cluster Deployment',
    excerpt: '500-node cluster for enterprise-wide AI initiatives',
  },
  {
    slug: 'enterprise-llm',
    title: 'Private LLM for Global Corporation',
    excerpt: 'Secure internal LLM deployment across 50+ offices',
  },
]

export default function EnterprisePage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies/industries" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Industries
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Enterprise <span className="text-gradient">Case Studies</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Large-scale AI deployments for global enterprises
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cases.map((caseStudy) => (
              <Link
                key={caseStudy.slug}
                href={`/case-studies/${caseStudy.slug}`}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">{caseStudy.title}</h3>
                <p className="text-gray-400 mb-4">{caseStudy.excerpt}</p>
                <span className="text-gradient font-semibold flex items-center">
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}