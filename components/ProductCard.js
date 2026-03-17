'use client'

import Link from 'next/link'
import { ArrowRight, Server, Cpu, Box } from 'lucide-react'

const products = [
  {
    icon: Cpu,
    title: 'AI Workstations',
    description: 'High-performance workstations for AI development, training, and inference',
    features: ['Multi-GPU Support', 'Up to 2TB RAM', 'NVMe Storage'],
    href: '/products/ai-workstation',
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?w=800',
  },
  {
    icon: Box,
    title: 'Mini AI PC',
    description: 'Compact yet powerful systems for edge AI and space-constrained deployments',
    features: ['Compact Design', 'Energy Efficient', 'Silent Operation'],
    href: '/products/mini-ai-pc',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800',
  },
  {
    icon: Server,
    title: 'AI Server Systems',
    description: 'Scalable server solutions for enterprise AI infrastructure and production workloads',
    features: ['Rack-Mount Design', 'Hot-Swappable', 'Enterprise Support'],
    href: '/products/server-systems',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
  },
]

export default function ProductCard() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-gradient">Product Line</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Purpose-built hardware for every stage of your AI journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.title}
              className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl overflow-hidden"
            >
              {/* 产品图片 */}
              <div 
                className="h-48 bg-cover bg-center" 
                style={{ backgroundImage: `url(${product.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] to-transparent" />
              </div>

              <div className="p-6">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-4">
                  <product.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">{product.title}</h3>
                <p className="text-gray-400 mb-4">{product.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-300">
                      <span className="w-1.5 h-1.5 bg-gradient-accent rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={product.href}
                  className="flex items-center text-gradient font-semibold hover:opacity-80 transition-opacity"
                >
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}