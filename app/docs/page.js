import Link from 'next/link'
import { Book, FileText, Download, HelpCircle, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Documentation | TopAiPC',
  description: 'Technical documentation, guides, and resources for TopAiPC AI infrastructure',
}

const docSections = [
  {
    icon: Book,
    title: 'Quick Start',
    description: 'Get up and running with TopAiPC systems in minutes',
    href: '/docs/quick-start',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FileText,
    title: 'Guides',
    description: 'In-depth guides for installation, deployment, and optimization',
    href: '/docs/guides',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: HelpCircle,
    title: 'FAQ',
    description: 'Frequently asked questions and troubleshooting tips',
    href: '/docs/faq',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Download,
    title: 'Download',
    description: 'Download drivers, manuals, and software tools',
    href: '/docs/download',
    color: 'from-green-500 to-teal-500',
  },
]

export default function DocsPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Documentation & <span className="text-gradient">Resources</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to deploy and manage your AI infrastructure
          </p>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {docSections.map((section) => (
              <Link
                key={section.title}
                href={section.href}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8"
              >
                <div className={`w-14 h-14 bg-gradient-to-r ${section.color} rounded-xl flex items-center justify-center mb-6`}>
                  <section.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{section.title}</h3>
                <p className="text-gray-400 mb-4">{section.description}</p>
                <span className="text-gradient font-semibold flex items-center">
                  Explore <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Popular Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/guides/local-llm" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Local LLM Deployment Guide</h3>
              <p className="text-gray-400 text-sm">Learn how to deploy large language models locally</p>
            </Link>
            <Link href="/docs/guides/gpu-guide" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">GPU Selection Guide</h3>
              <p className="text-gray-400 text-sm">Choose the right GPU for your AI workloads</p>
            </Link>
            <Link href="/docs/installation" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Installation Guide</h3>
              <p className="text-gray-400 text-sm">Step-by-step installation instructions</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}