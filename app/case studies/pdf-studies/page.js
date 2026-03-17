import Link from 'next/link'
import { ArrowLeft, FileText, Download, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'PDF Case Studies | TopAiPC',
  description: 'Download detailed case studies and technical documentation',
}

const pdfs = [
  {
    slug: 'pdf-1',
    title: 'Healthcare AI Imaging System',
    excerpt: 'Complete technical documentation and results',
    fileSize: '2.4 MB',
    pages: 12,
  },
  {
    slug: 'pdf-2',
    title: 'Enterprise AI Cluster Deployment',
    excerpt: '500-node cluster implementation guide',
    fileSize: '3.8 MB',
    pages: 18,
  },
]

export default function PDFStudiesPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Case Studies
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            PDF <span className="text-gradient">Case Studies</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Download detailed technical documentation and case studies
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {pdfs.map((pdf) => (
              <div
                key={pdf.slug}
                className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8 hover:border-gradient transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{pdf.title}</h3>
                      <p className="text-gray-400 mb-4">{pdf.excerpt}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{pdf.fileSize}</span>
                        <span>•</span>
                        <span>{pdf.pages} pages</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
                      <Download className="w-5 h-5" />
                      <span>Download</span>
                    </button>
                    <Link href={`/case-studies/${pdf.slug}`} className="text-gradient font-semibold flex items-center">
                      Details <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}