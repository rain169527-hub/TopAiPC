'use client'

import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'

const posts = [
  {
    slug: 'workstation-guide',
    title: 'Building Your First AI Workstation: Complete Guide',
    excerpt: 'Step-by-step guide to assembling a professional AI development workstation',
    date: '2025-01-15',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?w=800',
  },
  {
    slug: 'choosing-gpu-llm',
    title: 'Choosing the Right GPU for Large Language Models',
    excerpt: 'A comprehensive guide to selecting GPUs based on model size, budget, and performance',
    date: '2025-01-10',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1678789537429-12c235e75c2e?w=800',
  },
  {
    slug: 'local-vs-cloud',
    title: 'Local vs Cloud AI: Total Cost of Ownership Analysis',
    excerpt: 'Break down the real costs of cloud GPU rentals versus owning your AI infrastructure',
    date: '2025-01-05',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
  },
]

export default function BlogPreview() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              From Our <span className="text-gradient">Knowledge Base</span>
            </h2>
            <p className="text-xl text-gray-400">
              Latest insights on AI infrastructure and deployment
            </p>
          </div>
          <Link
            href="/resources"
            className="mt-6 md:mt-0 btn-gradient text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div
              key={post.slug}
              className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl overflow-hidden"
            >
              <Link href={`/resources/${post.slug}`}>
                <div 
                  className="h-48 bg-cover bg-center" 
                  style={{ backgroundImage: `url(${post.image})` }} 
                />
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-gray-400 text-sm mb-3">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 hover:text-gradient transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{post.excerpt}</p>
                  <span className="text-gradient font-semibold flex items-center">
                    Read More <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}