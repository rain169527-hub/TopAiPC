import Link from 'next/link'
import { ArrowLeft, Play, Download, Calendar, Clock } from 'lucide-react'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  const slug = params.slug
  
  // 示例案例数据
  const caseStudies = {
    'healthcare-ai-deployment': {
      title: 'Healthcare AI Imaging System',
      client: 'Major Hospital Network',
      date: '2024-01-15',
      readTime: '8 min read',
      industry: 'Healthcare',
    },
    'financial-fraud-detection': {
      title: 'Financial Fraud Detection Platform',
      client: 'Global Bank',
      date: '2024-02-20',
      readTime: '6 min read',
      industry: 'Finance',
    },
    'research-cluster': {
      title: 'University Research Computing Cluster',
      client: 'Top University',
      date: '2024-03-10',
      readTime: '10 min read',
      industry: 'Research',
    },
    'enterprise-ai-cluster': {
      title: 'Fortune 500 AI Cluster Deployment',
      client: 'Fortune 500 Company',
      date: '2024-01-25',
      readTime: '7 min read',
      industry: 'Enterprise',
    },
    'enterprise-llm': {
      title: 'Private LLM for Global Corporation',
      client: 'Multinational Corp',
      date: '2024-02-15',
      readTime: '9 min read',
      industry: 'Enterprise',
    },
    'fraud-detection': {
      title: 'Real-Time Fraud Detection Platform',
      client: 'Financial Institution',
      date: '2024-03-01',
      readTime: '5 min read',
      industry: 'Finance',
    },
    'risk-analysis': {
      title: 'AI-Powered Risk Analysis System',
      client: 'Insurance Company',
      date: '2024-02-28',
      readTime: '6 min read',
      industry: 'Finance',
    },
    'medical-imaging': {
      title: 'AI-Powered Medical Imaging System',
      client: 'Healthcare Provider',
      date: '2024-01-20',
      readTime: '8 min read',
      industry: 'Healthcare',
    },
    'patient-care': {
      title: 'Intelligent Patient Care Platform',
      client: 'Hospital Group',
      date: '2024-03-05',
      readTime: '7 min read',
      industry: 'Healthcare',
    },
    'university-cluster': {
      title: 'University Research Computing Cluster',
      client: 'Research University',
      date: '2024-02-10',
      readTime: '9 min read',
      industry: 'Research',
    },
    'genomics': {
      title: 'Genomics Research Platform',
      client: 'Biotech Lab',
      date: '2024-03-15',
      readTime: '10 min read',
      industry: 'Research',
    },
  }

  const caseStudy = caseStudies[slug]

  if (!caseStudy) {
    return {
      title: 'Case Study Not Found | TopAiPC',
    }
  }

  return {
    title: `${caseStudy.title} | TopAiPC`,
    description: caseStudy.excerpt || 'Detailed case study',
  }
}

export default function CaseStudyDetailPage({ params }) {
  const slug = params.slug
  
  // 示例案例数据
  const caseStudies = {
    'healthcare-ai-deployment': {
      title: 'Healthcare AI Imaging System',
      client: 'Major Hospital Network',
      date: '2024-01-15',
      readTime: '8 min read',
      industry: 'Healthcare',
      challenge: 'Needed to reduce diagnosis time and improve accuracy across multiple hospital locations',
      solution: 'Deployed AI-powered imaging system with TopAiPC workstations featuring NVIDIA RTX A6000 GPUs',
      results: [
        '60% faster diagnosis time',
        '95% accuracy improvement',
        '50% reduction in operational costs',
      ],
      videoUrl: 'https://youtube.com/watch?v=example',
      pdfUrl: '/downloads/case-study-healthcare.pdf',
    },
    'financial-fraud-detection': {
      title: 'Financial Fraud Detection Platform',
      client: 'Global Bank',
      date: '2024-02-20',
      readTime: '6 min read',
      industry: 'Finance',
      challenge: 'Processing millions of transactions daily with real-time fraud detection',
      solution: 'Implemented AI infrastructure with TopAiPC server systems for real-time analysis',
      results: [
        '99.9% fraud detection accuracy',
        'Processing 1M+ transactions daily',
        'Reduced false positives by 80%',
      ],
      videoUrl: null,
      pdfUrl: '/downloads/case-study-finance.pdf',
    },
    'research-cluster': {
      title: 'University Research Computing Cluster',
      client: 'Top University',
      date: '2024-03-10',
      readTime: '10 min read',
      industry: 'Research',
      challenge: 'Needed high-performance computing for scientific research',
      solution: 'Deployed 500-node AI cluster with TopAiPC enterprise systems',
      results: [
        '10x faster research computations',
        'Supporting 200+ researchers',
        'Published 50+ research papers',
      ],
      videoUrl: 'https://youtube.com/watch?v=example',
      pdfUrl: '/downloads/case-study-research.pdf',
    },
  }

  const caseStudy = caseStudies[slug]

  if (!caseStudy) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
          <p className="text-gray-400 mb-8">This case study is coming soon</p>
          <Link href="/case-studies" className="text-gradient font-semibold">
            ← Back to Case Studies
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Case Studies
          </Link>

          <div className="max-w-4xl">
            <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold mb-4 inline-block">
              {caseStudy.industry}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {caseStudy.title}
            </h1>
            <div className="flex items-center space-x-6 text-gray-400">
              <span className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {caseStudy.date}
              </span>
              <span className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                {caseStudy.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      {caseStudy.videoUrl && (
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="aspect-video bg-gray-900 rounded-2xl flex items-center justify-center">
              <button className="flex items-center space-x-4 px-8 py-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Play className="w-8 h-8 text-white" />
                <span className="text-white font-semibold">Watch Video</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Challenge</h2>
                <p className="text-gray-300">{caseStudy.challenge}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Solution</h2>
                <p className="text-gray-300">{caseStudy.solution}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Results</h2>
                <ul className="space-y-3">
                  {caseStudy.results.map((result, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Download</h3>
                {caseStudy.pdfUrl && (
                  <button className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity mb-4">
                    <Download className="w-5 h-5" />
                    <span>Download PDF</span>
                  </button>
                )}
                <div className="text-sm text-gray-400">
                  <p><strong>Client:</strong> {caseStudy.client}</p>
                  <p><strong>Date:</strong> {caseStudy.date}</p>
                  <p><strong>Industry:</strong> {caseStudy.industry}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}