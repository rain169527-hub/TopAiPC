import Link from 'next/link'
import { ArrowLeft, Check, Clock, Download, Server, Cpu } from 'lucide-react'

export const metadata = {
  title: 'Quick Start | TopAiPC Documentation',
  description: 'Get started with TopAiPC AI infrastructure in minutes',
}

const steps = [
  {
    icon: Download,
    title: '1. Choose Your System',
    description: 'Select the right AI workstation or server for your needs',
    details: [
      'Review our product catalog',
      'Compare specifications',
      'Contact sales for recommendations',
    ],
  },
  {
    icon: Server,
    title: '2. Place Your Order',
    description: 'Submit your order with custom configuration requirements',
    details: [
      'Fill out the contact form',
      'Specify GPU/CPU requirements',
      'Confirm delivery timeline',
    ],
  },
  {
    icon: Cpu,
    title: '3. Receive & Setup',
    description: 'Unbox and set up your system with our guided instructions',
    details: [
      'Unpack carefully',
      'Connect power and network',
      'Follow setup guide',
    ],
  },
  {
    icon: Check,
    title: '4. Start Building',
    description: 'Begin developing and deploying your AI models',
    details: [
      'Install required software',
      'Configure your environment',
      'Start training models',
    ],
  },
]

const prerequisites = [
  'Stable power supply (appropriate for your system)',
  'Network connection (Ethernet recommended)',
  'Adequate cooling and ventilation',
  'Monitor, keyboard, and mouse for initial setup',
]

export default function QuickStartPage() {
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
            Quick <span className="text-gradient">Start</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Get up and running with your TopAiPC system in 4 simple steps
          </p>
        </div>
      </section>

      {/* Prerequisites */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Clock className="w-6 h-6 mr-3 text-gradient" />
              Before You Begin
            </h2>
            <ul className="space-y-3">
              {prerequisites.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.title} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-gradient-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400 mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, index) => (
                        <li key={index} className="flex items-center space-x-2 text-gray-300">
                          <span className="w-1.5 h-1.5 bg-gradient-accent rounded-full" />
                          <span>{detail}</span>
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

      {/* Next Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Next Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/installation" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Installation Guide</h3>
              <p className="text-gray-400 text-sm">Detailed installation instructions</p>
            </Link>
            <Link href="/docs/guides" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Technical Guides</h3>
              <p className="text-gray-400 text-sm">In-depth technical documentation</p>
            </Link>
            <Link href="/contact" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Need Help?</h3>
              <p className="text-gray-400 text-sm">Contact our support team</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}