import Link from 'next/link'
import ProductHero from '@/components/ProductHero'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Enterprise AI System | TopAiPC',
  description: 'Enterprise AI server solutions',
}

export default function EnterpriseAiSystemPage() {
  return (
    <div className="pt-20 min-h-screen">
      <ProductHero productKey="enterprise-ai-system" />

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products/server-systems" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Server Systems
          </Link>

          {/* Content */}
        </div>
      </section>
    </div>
  )
}