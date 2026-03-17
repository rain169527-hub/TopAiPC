import Link from 'next/link'
import { ArrowRight, Users, Target, Award } from 'lucide-react'

export const metadata = {
  title: 'About Us | TopAiPC',
  description: 'Learn about TopAiPC - Enterprise AI Infrastructure Provider',
}

const stats = [
  { icon: Users, value: '500+', label: 'Clients Worldwide' },
  { icon: Target, value: '99.9%', label: 'Uptime SLA' },
  { icon: Award, value: '10+', label: 'Years Experience' },
]

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-gradient">TopAiPC</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Empowering businesses with enterprise-grade AI infrastructure
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/about/company" className="card-hover bg-card border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Our Company</h3>
              <p className="text-gray-400 mb-6">
                Learn about our mission, vision, and the team behind TopAiPC
              </p>
              <span className="text-gradient font-semibold flex items-center">
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </span>
            </Link>

            <Link href="/about/partners" className="card-hover bg-card border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Our Partners</h3>
              <p className="text-gray-400 mb-6">
                Discover our technology partners and success stories
              </p>
              <span className="text-gradient font-semibold flex items-center">
                View Partners <ArrowRight className="w-4 h-4 ml-2" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}