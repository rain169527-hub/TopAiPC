import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts } from '@/lib/markdown'
import { Calendar, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug)
  return {
    title: `${post.title} | TopAiPC`,
    description: post.excerpt,
  }
}

export default function BlogPost({ params }) {  // 注意：函数名改为 BlogPost
  const post = getPostBySlug(params.slug)
  
  if (!post) {
    notFound()
  }

  return (
    <div className="pt-20 min-h-screen">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/blog" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          {/* 修改了这里：/resources → /blog */}
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Articles
        </Link>

        <header className="mb-12">
          <div className="flex items-center space-x-4 text-gray-400 mb-4">
            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {post.date}
            </span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{post.title}</h1>
          <p className="text-xl text-gray-400">{post.excerpt}</p>
        </header>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="text-gray-300 space-y-4">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}