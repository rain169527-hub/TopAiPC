import Link from 'next/link'
import { ArrowLeft, Play, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Video Testimonials | TopAiPC',
  description: 'Watch customer success stories and video testimonials',
}

const videos = [
  {
    slug: 'video-1',
    title: 'Healthcare AI Deployment',
    excerpt: 'How a major hospital reduced diagnosis time by 60%',
    duration: '5:32',
    thumbnail: '/images/video-thumb-1.jpg',
  },
  {
    slug: 'video-2',
    title: 'Financial Fraud Detection',
    excerpt: 'Real-time fraud detection at scale',
    duration: '4:15',
    thumbnail: '/images/video-thumb-2.jpg',
  },
]

export default function VideoTestimonialsPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Case Studies
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Video <span className="text-gradient">Testimonials</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Watch how our customers transformed their businesses with AI
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((video) => (
              <Link
                key={video.slug}
                href={`/case-studies/${video.slug}`}
                className="card-hover bg-[#0B0F17] border border-gray-800 rounded-xl overflow-hidden"
              >
                <div className="relative h-64 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                  <span className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 text-white text-sm rounded">
                    {video.duration}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{video.title}</h3>
                  <p className="text-gray-400 mb-4">{video.excerpt}</p>
                  <span className="text-gradient font-semibold flex items-center">
                    Watch Video <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}