import Link from 'next/link'
import { ArrowLeft, Check, Database, Search, FileText } from 'lucide-react'

export const metadata = {
  title: 'RAG Knowledge Base | TopAiPC',
  description: 'Build retrieval-augmented generation systems powered by your own data',
}

const features = [
  'Custom Knowledge Base - Train on your documents, manuals, and data',
  'Accurate Responses - Ground AI answers in your actual content',
  'Easy Integration - Connect to existing databases and document stores',
  'Real-time Updates - Keep knowledge base current with automatic syncing',
  'Secure Access - Control who can access what information',
  'Multi-format Support - PDF, Word, Excel, Text, and more',
]

const specs = [
  { title: 'Vector Database', value: 'Pinecone / Milvus / Chroma' },
  { title: 'Embedding Models', value: 'OpenAI / HuggingFace / Custom' },
  { title: 'LLM Options', value: 'Llama / Mistral / GPT-4' },
  { title: 'Document Processing', value: 'OCR, Text Extraction, Chunking' },
  { title: 'API Access', value: 'REST API, Python SDK' },
]

export default function RAGKnowledgeBasePage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/solutions" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Solutions
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                RAG <span className="text-gradient">Knowledge Base</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Build retrieval-augmented generation systems powered by your own 
                data and documents. Get accurate, context-aware AI responses.
              </p>
              <Link
                href="/contact"
                className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
              >
                Get Started
              </Link>
            </div>

            <div className="bg-card border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.map((spec, index) => (
              <div key={index} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{spec.title}</h3>
                <p className="text-gray-400">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Common Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <FileText className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Customer Support</h3>
              <p className="text-gray-400">AI-powered support using your knowledge base</p>
            </div>
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Search className="w-8 h-8 text-pink-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Internal Search</h3>
              <p className="text-gray-400">Search across all company documents instantly</p>
            </div>
            <div className="bg-card border border-gray-800 rounded-xl p-6">
              <Database className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Data Analysis</h3>
              <p className="text-gray-400">Query and analyze structured data with AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Build Your Knowledge Base?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Contact our team for a custom quote tailored to your needs
          </p>
          <Link
            href="/contact"
            className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  )
}