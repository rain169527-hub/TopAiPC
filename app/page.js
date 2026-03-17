import Hero from '@/components/Hero'
import ImageCarousel from '@/components/ImageCarousel'
import ProblemCards from '@/components/ProblemCards'
import DeploymentProcess from '@/components/DeploymentProcess'
import CostComparison from '@/components/CostComparison'
import UseCases from '@/components/UseCases'
import BlogPreview from '@/components/BlogPreview'
import CTASection from '@/components/CTASection'
import { getAllPosts } from '@/lib/markdown'
import Link from 'next/link'
import { ArrowRight, Cpu, Box, Server } from 'lucide-react'

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3)

  const products = [
    {
      name: 'Mini AI PC',
      description: 'Compact yet powerful systems for edge AI and space-constrained deployments',
      href: '/products/mini-ai-pc',
      icon: Box,
      features: ['Compact Design', 'Energy Efficient', 'Silent Operation'],
    },
    {
      name: 'AI Workstations',
      description: 'High-performance workstations for AI development, training, and inference',
      href: '/products/ai-workstation',
      icon: Cpu,
      features: ['Multi-GPU Support', 'Up to 2TB RAM', 'NVMe Storage'],
    },
    {
      name: 'AI Server Systems',
      description: 'Scalable server solutions for enterprise AI infrastructure and production workloads',
      href: '/products/server-systems',
      icon: Server,
      features: ['Rack-Mount Design', 'Hot-Swappable', 'Enterprise Support'],
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Stats Section */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">500+</div>
              <div className="text-gray-400 text-sm">Deployments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">99.9%</div>
              <div className="text-gray-400 text-sm">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">24/7</div>
              <div className="text-gray-400 text-sm">Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">40+</div>
              <div className="text-gray-400 text-sm">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Deployment Ready Section */}
      <section className="py-20 bg-[#0B0F17] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/circuit-board.jpg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/90 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Deployment Ready
            </h2>
            <p className="text-xl text-gray-400">
              Complete solutions from design to production
            </p>
          </div>
        </div>
      </section>

      {/* Product Line Section */}
      <section className="py-20 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 标题 */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-gradient">Product Line</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Purpose-built hardware for every stage of your AI journey
            </p>
          </div>

          {/* 轮播图 - 新增 */}
          <div className="mb-16">
            <ImageCarousel />
          </div>

          {/* 产品卡片网格 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="bg-card border border-gray-800 rounded-xl overflow-hidden hover:border-gradient transition-colors group"
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
                  <product.icon className="w-16 h-16 text-blue-500" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
                  <p className="text-gray-400 mb-6">{product.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-300 text-sm">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <Link
                    href={product.href}
                    className="text-blue-400 hover:text-blue-300 font-semibold flex items-center group-hover:translate-x-1 transition-transform"
                  >
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Cards */}
      <ProblemCards />

      {/* Use Cases */}
      <UseCases />

      {/* Deployment Process */}
      <DeploymentProcess />

      {/* Cost Comparison */}
      <CostComparison />

      {/* Blog Preview */}
      {recentPosts.length > 0 && <BlogPreview posts={recentPosts} />}

      {/* CTA Section */}
      <CTASection />
    </main>
  )
}