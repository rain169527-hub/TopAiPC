import Link from 'next/link'
import ImageCarousel from '@/components/ImageCarousel'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Products | TopAiPC',
  description: 'Enterprise-grade AI workstations, mini AI PCs, and server systems',
}

const products = [
  {
    name: 'Mini AI PC',
    description: 'Compact AI computer for edge computing and space-constrained deployments',
    price: 'From $1,999',
    href: '/products/mini-ai-pc',
    features: ['NVIDIA Jetson / RTX A2000', 'Up to 64GB DDR5 RAM', 'Ultra-compact design'],
  },
  {
    name: 'AI Workstation',
    description: 'High-performance workstation for AI development and machine learning',
    price: 'From $4,999',
    href: '/products/ai-workstation',
    features: ['NVIDIA RTX 4090 / A6000', 'Up to 128GB DDR5 RAM', 'Intel Core i9 / AMD Threadripper'],
  },
  {
    name: 'AI Server Systems',
    description: 'Enterprise-grade server solutions for production AI workloads',
    price: 'From $15,999',
    href: '/products/server-systems',
    features: ['Up to 8x NVIDIA H100 / A100', 'Up to 2TB DDR5 ECC RAM', 'Dual Intel Xeon / AMD EPYC'],
  },
]

export default function ProductsPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            GPU <span className="text-gradient">Clusters</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            High-performance computing infrastructure for AI workloads
          </p>
        </div>
      </section>

      {/* 轮播图 - GPU Clusters 下面 */}
      <section className="py-8 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImageCarousel />
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8 hover:border-gradient transition-colors"
              >
                <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
                <p className="text-gray-400 mb-4">{product.description}</p>
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300 text-sm">
                      <span className="w-1.5 h-1.5 bg-gradient-accent rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-gradient font-semibold">{product.price}</span>
                  <Link
                    href={product.href}
                    className="text-gradient font-semibold flex items-center"
                  >
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Our team can design a tailored AI infrastructure for your specific needs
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