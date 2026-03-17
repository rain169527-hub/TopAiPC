import Link from 'next/link'
import { ArrowLeft, Check, Server, Cpu, Memory, HardDrive } from 'lucide-react'

export const metadata = {
  title: 'AI Hardware Guide | TopAiPC Documentation',
  description: 'Complete guide to AI hardware selection and configuration',
}

const components = [
  {
    icon: Cpu,
    title: 'CPU',
    description: 'Choose between Intel Xeon or AMD EPYC for server workloads',
    recommendations: [
      'Intel Xeon Gold/Platinum for enterprise',
      'AMD EPYC for multi-core performance',
      'Intel Core i9 for workstations',
    ],
  },
  {
    icon: Memory,
    title: 'Memory (RAM)',
    description: 'DDR5 ECC memory for reliability and performance',
    recommendations: [
      'Minimum 64GB for AI workstations',
      '128GB+ recommended for LLM training',
      'ECC memory for data integrity',
    ],
  },
  {
    icon: HardDrive,
    title: 'Storage',
    description: 'NVMe SSD for fast data access and model loading',
    recommendations: [
      'PCIe 4.0 NVMe for OS and applications',
      'Additional NVMe for datasets',
      'RAID configuration for redundancy',
    ],
  },
  {
    icon: Server,
    title: 'GPU',
    description: 'The most critical component for AI workloads',
    recommendations: [
      'NVIDIA RTX 4090 for entry-level',
      'RTX A6000 for professional',
      'H100/A100 for enterprise',
    ],
  },
]

const configurations = [
  {
    name: 'Entry Workstation',
    cpu: 'Intel Core i9-14900K',
    gpu: 'NVIDIA RTX 4090',
    ram: '64GB DDR5',
    storage: '2TB NVMe',
    useCase: 'AI development, small models',
  },
  {
    name: 'Professional Workstation',
    cpu: 'AMD Threadripper PRO',
    gpu: '2x RTX A6000',
    ram: '256GB DDR5',
    storage: '4TB NVMe',
    useCase: 'Model training, medium datasets',
  },
  {
    name: 'Enterprise Server',
    cpu: 'Dual Intel Xeon Gold',
    gpu: '4x H100/A100',
    ram: '1TB DDR5 ECC',
    storage: '10TB+ NVMe RAID',
    useCase: 'Large-scale training, production',
  },
]

const checklist = [
  'Verify PSU can handle total system power draw',
  'Ensure adequate cooling for all components',
  'Check physical dimensions fit your space',
  'Confirm compatibility between components',
  'Plan for future expansion (RAM, GPU slots)',
  'Consider noise levels for office environments',
]

export default function AIHardwarePage() {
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
              <Server className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              AI <span className="text-gradient">Hardware Guide</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl">
            Complete guide to selecting and configuring AI hardware
          </p>
        </div>
      </section>

      {/* Components */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Key Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {components.map((component) => (
              <div key={component.title} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <component.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{component.title}</h3>
                    <p className="text-gray-400 mb-4">{component.description}</p>
                    <ul className="space-y-2">
                      {component.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-center text-gray-300 text-sm">
                          <Check className="w-4 h-4 mr-2 text-green-500" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Configurations */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Recommended Configurations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {configurations.map((config) => (
              <div key={config.name} className="bg-card border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{config.name}</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">CPU:</span>
                    <span className="text-gray-300">{config.cpu}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">GPU:</span>
                    <span className="text-gray-300">{config.gpu}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">RAM:</span>
                    <span className="text-gray-300">{config.ram}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Storage:</span>
                    <span className="text-gray-300">{config.storage}</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-800">
                  <p className="text-gray-400 text-sm"><strong>Best for:</strong> {config.useCase}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Pre-Purchase Checklist</h2>
          <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
            <ul className="space-y-4">
              {checklist.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Related Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/guides/gpu-guide" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">GPU Guide</h3>
              <p className="text-gray-400 text-sm">Deep dive into GPU selection</p>
            </Link>
            <Link href="/docs/guides/local-llm" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Local LLM Guide</h3>
              <p className="text-gray-400 text-sm">Deploy models on your hardware</p>
            </Link>
            <Link href="/contact" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Custom Build</h3>
              <p className="text-gray-400 text-sm">Get a custom quote</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}