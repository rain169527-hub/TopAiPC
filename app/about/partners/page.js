import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'

export const metadata = {
  title: 'Our Partners | TopAiPC',
  description: 'Technology partners and collaborations',
}

const partners = [
  {
    name: 'NVIDIA',
    category: 'GPU Technology',
    description: 'Official NVIDIA partner for AI and data center solutions',
    logo: 'NVIDIA',
  },
  {
    name: 'Intel',
    category: 'Processor Technology',
    description: 'Intel Xeon and Core processor solutions',
    logo: 'Intel',
  },
  {
    name: 'AMD',
    category: 'Processor Technology',
    description: 'AMD EPYC and Threadripper solutions',
    logo: 'AMD',
  },
  {
    name: 'Supermicro',
    category: 'Server Hardware',
    description: 'Enterprise server chassis and components',
    logo: 'Supermicro',
  },
]

const certifications = [
  'ISO 9001:2015 Quality Management',
  'NVIDIA Certified Systems',
  'Intel Technology Provider',
  'Microsoft Azure Stack Compatible',
]

export default function PartnersPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/about" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to About
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-gradient">Partners</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mb-12">
            We work with industry-leading technology providers to deliver 
            the best AI infrastructure solutions.
          </p>

          {/* Partners Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="bg-card border border-gray-800 rounded-xl p-6 text-center"
              >
                <div className="w-20 h-20 bg-gradient-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{partner.logo}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{partner.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{partner.category}</p>
                <p className="text-gray-500 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="bg-card border border-gray-800 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Certifications & Compliance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div key={cert} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-gray-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}