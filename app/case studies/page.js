import Link from 'next/link'
import { ArrowLeft, Video, FileText, Building2, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Case Studies | TopAiPC',
  description: 'Real-world success stories and case studies from TopAiPC customers',
}

// 这里稍后会从 CMS 获取数据
const featuredCases = [
  {
    slug: 'healthcare-ai-deployment',
    title: 'Healthcare AI Imaging System',
    excerpt: 'Deployed AI-powered medical imaging system reducing diagnosis time by 60%',
    type: 'video',
    industry: 'healthcare',
    image: '/images/case-studies/healthcare.jpg',
  },
  {
    slug: 'financial-fraud-detection',
    title: 'Financial Fraud Detection Platform',
    excerpt: 'Real-time fraud detection system processing 1M+ transactions daily',
    type: 'pdf',
    industry: 'finance',
    image: '/images/case-studies/finance.jpg',
  },
  {
    slug: 'research-cluster',
    title: 'University Research Computing Cluster',
    excerpt: '500-node AI cluster accelerating scientific research',
    type: 'video',
    industry: 'research',
    image: '/images/case-studies/research.jpg',
  },
]

export default function CaseStudiesPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Case <span className="text-gradient">Studies</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Real-world success stories from organizations using TopAiPC infrastructure
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Link href="/case-studies/video-testimonials" className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
              <Video className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Video Testimonials</h3>
              <p className="text-gray-400">Watch customer success stories</p>
            </Link>
            <Link href="/case-studies/pdf-studies" className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
              <FileText className="w-12 h-12 text-purple-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">PDF Case Studies</h3>
              <p className="text-gray-400">Download detailed case studies</p>
            </Link>
            <Link href="/case-studies/industries" className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
              <Building2 className="w-12 h-12 text-green-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">By Industry</h3>
              <p className="text-gray-400">Browse cases by industry</p>
            </Link>
          </div>

          {/* Featured Cases */}
          <h2 className="text-3xl font-bold text-white mb-8">Featured Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCases.map((caseStudy) => (
              <Link
                key={caseStudy.slug}
                href={`/case-studies/${caseStudy.slug}`}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600" />
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full capitalize">
                      {caseStudy.industry}
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-gray-400 text-xs rounded-full capitalize">
                      {caseStudy.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{caseStudy.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{caseStudy.excerpt}</p>
                  <span className="text-gradient font-semibold flex items-center">
                    Read More <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}