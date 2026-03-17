import Link from 'next/link'
import { ArrowLeft, HelpCircle, ChevronDown } from 'lucide-react'

export const metadata = {
  title: 'FAQ | TopAiPC Documentation',
  description: 'Frequently asked questions about TopAiPC products and services',
}

const faqCategories = [
  {
    category: 'General',
    questions: [
      {
        q: 'What is TopAiPC?',
        a: 'TopAiPC is a provider of enterprise-grade AI infrastructure solutions, including AI workstations, mini AI PCs, and server systems designed for machine learning and deep learning workloads.',
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location. Contact us for a quote.',
      },
      {
        q: 'What is your warranty policy?',
        a: 'All our systems come with a standard 3-year warranty covering hardware defects. Extended warranty options are available for enterprise customers.',
      },
      {
        q: 'Do you offer custom configurations?',
        a: 'Yes! We specialize in custom builds tailored to your specific AI workloads. Contact our sales team to discuss your requirements.',
      },
    ],
  },
  {
    category: 'Technical',
    questions: [
      {
        q: 'What OS do you recommend for AI workloads?',
        a: 'We recommend Ubuntu 22.04 LTS for most AI workloads due to better driver support and compatibility with AI frameworks. Windows is also supported for certain use cases.',
      },
      {
        q: 'Do your systems come with pre-installed software?',
        a: 'Our systems come with a clean OS installation. We can provide optional software setup services including CUDA, PyTorch, TensorFlow, and other AI frameworks.',
      },
      {
        q: 'Can I upgrade components later?',
        a: 'Yes, our systems are designed for upgradability. You can upgrade RAM, storage, and even GPUs (within power and physical constraints).',
      },
      {
        q: 'What kind of support do you offer?',
        a: 'We offer 24/7 technical support for enterprise customers, and business hours support for standard customers. Remote diagnostics and on-site service are available.',
      },
    ],
  },
  {
    category: 'Ordering & Delivery',
    questions: [
      {
        q: 'How long does it take to receive my order?',
        a: 'Standard configurations ship within 5-7 business days. Custom configurations may take 2-3 weeks depending on complexity and component availability.',
      },
      {
        q: 'Can I cancel or modify my order?',
        a: 'Orders can be modified or cancelled within 24 hours of placement. After that, modifications may incur fees depending on production status.',
      },
      {
        q: 'Do you offer financing options?',
        a: 'Yes, we offer financing options for qualified business customers. Contact our sales team for details.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept credit cards, wire transfers, and purchase orders for qualified business customers.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/docs" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Docs
          </Link>

          <div className="flex items-center space-x-4 mb-4">
            <div className="w-14 h-14 bg-gradient-accent rounded-xl flex items-center justify-center">
              <HelpCircle className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl">
            Find answers to common questions about our products and services
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category) => (
            <div key={category.category} className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-gradient-accent rounded-full mr-3" />
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((faq, index) => (
                  <div key={index} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                      <ChevronDown className="w-5 h-5 text-gradient mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-3">{faq.q}</h3>
                        <p className="text-gray-400">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Our team is here to help. Contact us for personalized support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
            >
              Contact Us
            </Link>
            <Link
              href="/docs"
              className="bg-card border border-gray-800 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors"
            >
              Browse Documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}