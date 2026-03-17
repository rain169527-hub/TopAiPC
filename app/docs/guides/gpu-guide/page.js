import Link from 'next/link'
import { ArrowLeft, Check, Cpu, Zap, DollarSign } from 'lucide-react'

export const metadata = {
  title: 'GPU Selection Guide | TopAiPC Documentation',
  description: 'Choose the right GPU for your AI workloads and budget',
}

const gpuComparison = [
  {
    name: 'RTX 4090',
    vram: '24GB GDDR6X',
    cuda: '16384',
    tdp: '450W',
    price: '$1,599',
    bestFor: 'Entry-level AI development',
  },
  {
    name: 'RTX A6000',
    vram: '48GB GDDR6',
    cuda: '10752',
    tdp: '300W',
    price: '$4,650',
    bestFor: 'Professional AI workstations',
  },
  {
    name: 'H100',
    vram: '80GB HBM3',
    cuda: '18432',
    tdp: '700W',
    price: '$30,000+',
    bestFor: 'Enterprise AI training',
  },
  {
    name: 'A100',
    vram: '40/80GB HBM2',
    cuda: '6912',
    tdp: '400W',
    price: '$15,000+',
    bestFor: 'Data center deployments',
  },
]

const useCases = [
  {
    title: 'LLM Training',
    recommendation: 'H100 or A100 (80GB)',
    reason: 'Large VRAM capacity for model parameters',
  },
  {
    title: 'LLM Inference',
    recommendation: 'RTX 4090 or A6000',
    reason: 'Good balance of VRAM and cost',
  },
  {
    title: 'Computer Vision',
    recommendation: 'RTX 4090 or A6000',
    reason: 'High CUDA core count for parallel processing',
  },
  {
    title: 'Multi-Model Serving',
    recommendation: 'Multiple RTX 4090 or A100',
    reason: 'Distribute load across multiple GPUs',
  },
]

const considerations = [
  {
    icon: Cpu,
    title: 'VRAM Capacity',
    description: 'Determine model size you need to run. 7B models need ~16GB, 70B models need ~80GB+',
  },
  {
    icon: Zap,
    title: 'Power Requirements',
    description: 'Ensure your PSU can handle the GPU TDP plus system overhead',
  },
  {
    icon: DollarSign,
    title: 'Budget',
    description: 'Balance performance needs with available budget',
  },
]

export default function GPUGuidePage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/docs/guides" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Guides
          </Link>

          <div className="flex items-center space-x-4 mb-4">
            <div className="w-14 h-14 bg-gradient-accent rounded-xl flex items-center justify-center">
              <Cpu className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              GPU <span className="text-gradient">Selection Guide</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl">
            Choose the right GPU for your AI workloads and budget
          </p>
        </div>
      </section>

      {/* Considerations */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Key Considerations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {considerations.map((item) => (
              <div key={item.title} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GPU Comparison */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">GPU Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-card border border-gray-800 rounded-xl">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="px-6 py-4 text-left text-white font-semibold">GPU</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">VRAM</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">CUDA Cores</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">TDP</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">Price</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                {gpuComparison.map((gpu) => (
                  <tr key={gpu.name} className="border-b border-gray-800">
                    <td className="px-6 py-4 text-gray-300 font-semibold">{gpu.name}</td>
                    <td className="px-6 py-4 text-gray-300">{gpu.vram}</td>
                    <td className="px-6 py-4 text-gray-300">{gpu.cuda}</td>
                    <td className="px-6 py-4 text-gray-300">{gpu.tdp}</td>
                    <td className="px-6 py-4 text-gray-300">{gpu.price}</td>
                    <td className="px-6 py-4 text-gray-300">{gpu.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Recommendations by Use Case</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((useCase) => (
              <div key={useCase.title} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-gray-300"><strong>Recommended:</strong> {useCase.recommendation}</span>
                  </div>
                  <p className="text-gray-400 text-sm ml-7">{useCase.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Related Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/guides/local-llm" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Local LLM Guide</h3>
              <p className="text-gray-400 text-sm">Deploy models on your GPU</p>
            </Link>
            <Link href="/docs/guides/ai-hardware" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">AI Hardware</h3>
              <p className="text-gray-400 text-sm">Complete system configuration</p>
            </Link>
            <Link href="/contact" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Need Help?</h3>
              <p className="text-gray-400 text-sm">Contact our experts</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}