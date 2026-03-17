import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, ArrowRight } from 'lucide-react'
import { getAllPosts } from '@/lib/markdown'

export const metadata = {
  title: 'AI Industry News | TopAiPC Blog',
  description: 'Latest news and trends in the AI industry',
}

export default function AIIndustryPage() {
  // 获取所有文章（实际应该过滤出 AI Industry 分类的文章）
  const allPosts = getAllPosts()
  
  // 这里简化处理，显示所有文章
  // 实际项目中应该在 Markdown 文件里添加 category 字段来过滤
  const posts = allPosts.filter(post => 
    post.categories?.includes('AI Industry') || allPosts.length > 0
  )

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI <span className="text-gradient">Industry</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Latest news, trends, and insights from the AI industry
          </p>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length > 0 ? (
            <div className="space-y-8">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl p-8 block"
                >
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="flex items-center space-x-4 text-gray-400 text-sm">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-3">{post.title}</h2>
                  <p className="text-gray-400 mb-4">{post.excerpt}</p>
                  <span className="text-gradient font-semibold flex items-center">
                    Read More <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg mb-4">No articles in this category yet</p>
              <Link href="/blog" className="text-gradient font-semibold">
                Browse All Articles →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Other Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog/tutorials" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-2">Tutorials</h3>
              <p className="text-gray-400">Step-by-step guides and how-tos</p>
            </Link>
            <Link href="/blog/product-updates" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-2">Product Updates</h3>
              <p className="text-gray-400">Latest product news and releases</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}