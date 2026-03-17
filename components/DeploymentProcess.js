'use client'

import { MessageSquare, Layout, Cpu, Server, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Consultation',
    description: 'Understand your AI workload requirements and constraints',
  },
  {
    icon: Layout,
    number: '02',
    title: 'Architecture Design',
    description: 'Create optimal hardware configuration for your use case',
  },
  {
    icon: Cpu,
    number: '03',
    title: 'Hardware Build',
    description: 'Assemble and test your custom AI system',
  },
  {
    icon: Server,
    number: '04',
    title: 'Model Deployment',
    description: 'Install and configure AI frameworks and models',
  },
  {
    icon: CheckCircle,
    number: '05',
    title: 'Optimization & Delivery',
    description: 'Fine-tune performance and deliver ready-to-use system',
  },
]

export default function DeploymentProcess() {
  return (
    <section className="py-24 bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Deployment <span className="text-gradient">Process</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From consultation to production-ready in 5 streamlined steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* 步骤编号圆圈 */}
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-8 h-8 text-white" />
              </div>

              {/* 步骤编号 */}
              <div className="text-center mb-4">
                <span className="text-gradient text-sm font-semibold">{step.number}</span>
              </div>

              {/* 内容 */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}