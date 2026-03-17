'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// ============================================
// 📸 轮播图配置 - 在这里更换您的产品图片
// ============================================
const slides = [
  {
    id: 1,
    title: 'Mini AI PC',
    description: 'Compact AI computers for edge computing',
    // 👇 更换这里的图片 URL
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'AI Workstation',
    description: 'High-performance workstations for AI development',
    // 👇 更换这里的图片 URL
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?w=1200&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'AI Server Systems',
    description: 'Enterprise-grade server solutions',
    // 👇 更换这里的图片 URL
    image: 'https://images.unsplash.com/photo-1563205764-6cfc9a3aa30f?w=1200&h=600&fit=crop',
  },
]
// ============================================

export default function ImageCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loadedImages, setLoadedImages] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  // 预加载图片
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image()
      img.src = slide.image
      img.onload = () => {
        setLoadedImages((prev) => ({ ...prev, [slide.id]: true }))
      }
    })
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide
        const isLoaded = loadedImages[slide.id]

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* 背景图片 */}
            <div
              className="w-full h-full bg-cover bg-center bg-gray-800"
              style={{ 
                backgroundImage: isLoaded ? `url(${slide.image})` : 'none',
                backgroundColor: '#1f2937'
              }}
            >
              {/* 遮罩层 */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
              
              {/* 内容 */}
              <div className="relative h-full flex items-center px-8 md:px-16">
                <div className="max-w-3xl">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-300">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* 加载状态 */}
      {Object.keys(loadedImages).length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-white text-xl">Loading...</div>
        </div>
      )}

      {/* 导航按钮 */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors z-20"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors z-20"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* 指示点 */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-blue-500 w-8' : 'bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  )
}