import Link from 'next/link'
import { ArrowLeft, Cpu, Server, Brain, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Guides | TopAiPC Documentation',
  description: 'Technical guides for AI infrastructure deployment and optimization',
}

const guides = [
  {
    icon: Brain,
    title: 'Local LLM',
    description: 'Deploy and run large language models on your local infrastructure',
    href: '/docs/guides/local-llm',
    topics: ['Model Selection', 'Quantization', 'Performance Tuning', 'Memory Optimization'],
  },
  {
    icon: Cpu,
    title: 'GPU Guide',
    description: 'Select and configure GPUs for optimal AI performance',
    href: '/docs/guides/gpu-guide',
    topics: ['GPU Comparison', 'Multi-GPU Setup', 'VRAM Requirements', 'Power Management'],
  },
  {
    icon: Server,
    title: 'AI Hardware',
    description: 'Hardware specifications and configuration best practices',
    href: '/docs/guides/ai-hardware',
    topics: ['Workstation Setup', 'Server Configuration', 'Storage Options', 'Networking'],
  },
]

export default function GuidesPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/docs" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Docs
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-gradient">Guides</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            In-depth guides for deploying and optimizing AI infrastructure
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {guides.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8 block"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <guide.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">{guide.title}</h3>
                    <p className="text-gray-400 mb-4">{guide.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {guide.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    <span className="text-gradient font-semibold flex items-center">
                      Read Guide <ArrowRight className="w-4 h-4 ml-2" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}