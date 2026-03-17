import Link from 'next/link'
import { getAllPosts } from '@/lib/markdown'
import { Calendar, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Knowledge Base | TopAiPC',
  description: 'AI infrastructure insights, guides, and best practices',
}

export default function ResourcesPage() {
  const posts = getAllPosts()

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Knowledge <span className="text-gradient">Base</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Insights, guides, and best practices for AI infrastructure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link key={post.slug} href={`/resources/${post.slug}`}>
                <div className="card-hover bg-card border border-gray-800 rounded-xl overflow-hidden h-full">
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}