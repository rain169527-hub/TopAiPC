import Link from 'next/link'
import { ArrowLeft, Check, Server, Cloud, Database } from 'lucide-react'

export const metadata = {
  title: 'Deployment Guide | TopAiPC Documentation',
  description: 'Deploy AI models and applications on TopAiPC infrastructure',
}

const deploymentOptions = [
  {
    icon: Server,
    title: 'Local Deployment',
    description: 'Run models directly on your TopAiPC workstation or server',
    pros: ['Full control', 'No latency', 'Data privacy'],
    cons: ['Hardware costs', 'Maintenance required'],
  },
  {
    icon: Cloud,
    title: 'Hybrid Deployment',
    description: 'Combine local infrastructure with cloud bursting for peak loads',
    pros: ['Scalability', 'Cost optimization', 'Flexibility'],
    cons: ['Complexity', 'Network dependency'],
  },
  {
    icon: Database,
    title: 'Cluster Deployment',
    description: 'Deploy across multiple systems for distributed workloads',
    pros: ['High availability', 'Scalable', 'Load balancing'],
    cons: ['Network complexity', 'Higher initial cost'],
  },
]

const steps = [
  {
    title: '1. Choose Your Stack',
    content: 'Select the right AI framework and tools for your use case (PyTorch, TensorFlow, etc.)',
  },
  {
    title: '2. Prepare Your Environment',
    content: 'Set up Docker containers, virtual environments, or Kubernetes clusters',
  },
  {
    title: '3. Configure Models',
    content: 'Download or train your models, optimize for your hardware',
  },
  {
    title: '4. Deploy & Monitor',
    content: 'Deploy to production and set up monitoring and alerting',
  },
]

export default function DeploymentGuidePage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/docs" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Docs
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Deployment <span className="text-gradient">Guide</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Deploy AI models and applications on your TopAiPC infrastructure
          </p>
        </div>
      </section>

      {/* Deployment Options */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Deployment Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {deploymentOptions.map((option) => (
              <div key={option.title} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mb-4">
                  <option.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{option.title}</h3>
                <p className="text-gray-400 mb-4">{option.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-green-500 mb-2">Pros:</h4>
                  {option.pros.map((pro, i) => (
                    <div key={i} className="flex items-center text-gray-300 text-sm mb-1">
                      <Check className="w-4 h-4 mr-2 text-green-500" />
                      {pro}
                    </div>
                  ))}
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-orange-500 mb-2">Cons:</h4>
                  {option.cons.map((con, i) => (
                    <div key={i} className="flex items-center text-gray-300 text-sm">
                      <span className="w-4 h-4 mr-2 text-orange-500">•</span>
                      {con}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Deployment Process</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {steps.map((step) => (
              <div key={step.title} className="bg-card border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Related Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/guides/local-llm" className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Local LLM Guide</h3>
              <p className="text-gray-400 text-sm">Deploy large language models locally</p>
            </Link>
            <Link href="/docs/guides/gpu-guide" className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">GPU Optimization</h3>
              <p className="text-gray-400 text-sm">Maximize GPU performance</p>
            </Link>
            <Link href="/docs/faq" className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">FAQ</h3>
              <p className="text-gray-400 text-sm">Common deployment questions</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}