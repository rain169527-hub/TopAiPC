'use client'

import Link from 'next/link'
import { Cpu, Box, Server, Network, ArrowRight, Download, Database } from 'lucide-react'

const productData = {
  'mini-ai-pc': {
    title: 'Mini AI PC',
    subtitle: 'Compact AI Computers for Edge Computing',
    description: 'Powerful edge computing solutions in an ultra-compact form factor. Perfect for space-constrained deployments requiring high-performance AI inference.',
    icon: Box,
    features: [
      'Ultra-compact design',
      'NVIDIA Jetson / RTX A2000',
      'Up to 64GB DDR5 RAM',
      'Fanless operation available',
      'Wide temperature range',
    ],
    gradient: 'from-slate-900 via-blue-950 to-slate-900',
    accentColor: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    productImage: '/images/products/mini-ai-pc.jpg',
    specifications: {
      processor: 'Intel Core i7 / AMD Ryzen 7',
      gpu: 'NVIDIA Jetson Orin / RTX A2000',
      memory: 'Up to 64GB DDR5',
      storage: 'Up to 2TB NVMe SSD',
      connectivity: 'Dual 10GbE, WiFi 6E, Bluetooth 5.3',
      power: '65W - 150W',
    },
  },
  'ai-workstation': {
    title: 'AI Workstation',
    subtitle: 'High-Performance AI Development Platform',
    description: 'Professional workstations designed for AI development, model training, and intensive machine learning workloads.',
    icon: Cpu,
    features: [
      'NVIDIA RTX 4090 / A6000',
      'Up to 128GB DDR5 RAM',
      'Intel Core i9 / AMD Threadripper',
      'Multi-GPU support',
      'Enterprise-grade reliability',
    ],
    gradient: 'from-slate-900 via-indigo-950 to-slate-900',
    accentColor: 'from-indigo-500/20 to-purple-500/20',
    borderColor: 'border-indigo-500/30',
    productImage: '/images/products/ai-workstation.jpg',
    specifications: {
      processor: 'Intel Core i9-13900K / AMD Threadripper PRO 5995WX',
      gpu: 'NVIDIA RTX 4090 / RTX A6000 (Multi-GPU)',
      memory: 'Up to 128GB DDR5-5600',
      storage: 'Up to 8TB NVMe SSD (RAID)',
      connectivity: 'Dual 10GbE, Thunderbolt 4',
      power: '1000W - 1600W Redundant PSU',
    },
  },
  'edge-ai-system': {
    title: 'Edge AI System',
    subtitle: 'Real-Time Edge Inference Solutions',
    description: 'Compact edge AI systems optimized for real-time inference at the edge. Deploy AI models closer to your data sources.',
    icon: Network,
    features: [
      'Low-latency inference',
      'Compact edge deployment',
      'Real-time processing',
      'Ruggedized design',
      'Remote management',
    ],
    gradient: 'from-slate-900 via-cyan-950 to-slate-900',
    accentColor: 'from-cyan-500/20 to-teal-500/20',
    borderColor: 'border-cyan-500/30',
    productImage: '/images/products/edge-ai-system.jpg',
    specifications: {
      processor: 'Intel Xeon E-2378 / AMD EPYC Embedded',
      gpu: 'NVIDIA A2 / T4 / RTX A2000',
      memory: 'Up to 128GB DDR4 ECC',
      storage: 'Up to 4TB NVMe SSD',
      connectivity: 'Dual 10GbE, 4G/5G optional',
      power: '200W - 400W',
    },
  },
  'enterprise-ai-system': {
    title: 'Enterprise AI System',
    subtitle: 'Scalable Enterprise AI Infrastructure',
    description: 'Enterprise-grade server solutions for large-scale AI deployments. Built for production workloads and maximum uptime.',
    icon: Server,
    features: [
      'Up to 8x NVIDIA H100 / A100',
      'Up to 2TB DDR5 ECC RAM',
      'Dual Intel Xeon / AMD EPYC',
      'Redundant power supply',
      '24/7 enterprise support',
    ],
    gradient: 'from-slate-900 via-slate-800 to-slate-900',
    accentColor: 'from-slate-500/20 to-blue-500/20',
    borderColor: 'border-slate-500/30',
    productImage: '/images/products/enterprise-ai-system.jpg',
    specifications: {
      processor: 'Dual Intel Xeon Platinum 8480+ / AMD EPYC 9654',
      gpu: 'Up to 8x NVIDIA H100 / A100 / L40',
      memory: 'Up to 2TB DDR5-4800 ECC',
      storage: 'Up to 100TB NVMe (All-Flash)',
      connectivity: 'Quad 100GbE, InfiniBand optional',
      power: '3000W - 6000W Redundant PSU',
    },
  },
}

export default function ProductHero({ productKey }) {
  const product = productData[productKey]
  
  if (!product) {
    return null
  }

  const Icon = product.icon

  return (
    <section className={`relative py-20 bg-gradient-to-br ${product.gradient} overflow-hidden border-b ${product.borderColor}`}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${product.accentColor} rounded-full blur-3xl opacity-30`} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-br ${product.accentColor} backdrop-blur-sm rounded-2xl flex items-center justify-center border ${product.borderColor}`}>
                <Icon className="w-8 h-8 text-blue-300" />
              </div>
              <span className="text-blue-200 text-lg font-medium">{product.subtitle}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {product.title}
            </h1>
            
            <p className="text-xl text-blue-100/80 mb-8 leading-relaxed">
              {product.description}
            </p>

            <ul className="space-y-3 mb-8">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center text-blue-100/90">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg shadow-blue-500/25"
              >
                Get Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
              >
                <Download className="w-5 h-5 mr-2" />
                Request Spec Sheet
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden flex items-center justify-center">
                {product.productImage ? (
                  <img 
                    src={product.productImage} 
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Icon className="w-32 h-32 text-blue-400/50" />
                )}
              </div>
              <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${product.accentColor} rounded-full blur-2xl opacity-50`} />
              <div className={`absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br ${product.accentColor} rounded-full blur-2xl opacity-30`} />
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Database className="w-5 h-5 mr-2 text-blue-400" />
                Technical Specifications
              </h3>
              
              <div className="space-y-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b border-white/10 last:border-0">
                    <span className="text-blue-200 capitalize text-sm">{key}</span>
                    <span className="text-white font-medium text-sm text-right">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <p className="text-xs text-blue-200">
                  <span className="font-semibold">Note:</span> Custom configurations available. 
                  <Link href="/contact" className="text-blue-400 hover:text-blue-300 underline ml-1">
                    Contact us
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}