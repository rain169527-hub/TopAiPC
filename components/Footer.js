'use client'

import Link from 'next/link'
import { Twitter, Linkedin, Github, Mail, ArrowRight } from 'lucide-react'

const footerLinks = {
  products: {
    title: 'Products',
    links: [
      { name: 'Mini AI PC', href: '/products/mini-ai-pc' },
      { name: 'AI Workstations', href: '/products/ai-workstation' },
      { name: 'Edge AI System', href: '/products/server-systems/edge-ai-system' },
      { name: 'Enterprise AI System', href: '/products/server-systems/enterprise-ai-system' },
    ],
  },
  about: {
    title: 'About',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Company', href: '/about/company' },
      { name: 'Partners', href: '/about/partners' },
    ],
  },
  docs: {
    title: 'Docs',
    links: [
      { name: 'Documentation', href: '/docs' },
      { name: 'Quick Start', href: '/docs/quick-start' },
      { name: 'FAQ', href: '/docs/faq' },
      { name: 'Download', href: '/docs/download' },
    ],
  },
  blog: {
    title: 'Blog',
    links: [
      { name: 'AI Industry', href: '/blog/ai-industry' },
      { name: 'Tutorials', href: '/blog/tutorials' },
      { name: 'Product Updates', href: '/blog/product-updates' },
    ],
  },
  contact: {
    title: 'Contact',
    links: [
      { name: 'Get in Touch', href: '/contact' },
      { name: 'Support', href: '/service/support' },
      { name: 'Deployment', href: '/service/deployment' },
      { name: 'Maintenance', href: '/service/maintenance' },
    ],
  },
}

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
  { name: 'GitHub', icon: Github, href: 'https://github.com' },
  { name: 'Email', icon: Mail, href: 'mailto:contact@topaipc.com' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0B0F17] border-t border-gray-800">
      <style jsx global>{`
        @keyframes footer-logo-breathe {
          0%, 100% {
            transform: scale(0.85);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .footer-logo-icon-breathe {
          animation: footer-logo-breathe 3s ease-in-out infinite;
        }
        .footer-logo-text-breathe {
          animation: footer-logo-breathe 3s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 修改：从 grid-cols-6 改为 grid-cols-7，让 Contact 能并排显示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8">
          {/* Brand Column - 占 2 列 */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2.5 mb-4 group">
              {/* Logo 图标 - 呼吸动画 0.85-1.05 */}
              <div className="relative w-10 h-10 footer-logo-icon-breathe">
                {/* 背景渐变 - 跟顶部一致 */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-xl shadow-lg shadow-blue-500/30" />
                {/* 高光效果 */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent rounded-xl" />
                {/* 文字 T */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">T</span>
                </div>
              </div>
              {/* Logo 文字 - 渐变 + 发光 + 呼吸动画 */}
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-200 via-purple-200 to-cyan-200 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(147,51,234,0.4)] group-hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.6)] transition-all duration-300 footer-logo-text-breathe">
                TopAiPC
              </span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Enterprise-grade AI infrastructure solutions for businesses of all sizes.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                >
                  <social.icon className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Products Column - 占 1 列 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.products.title}</h3>
            <ul className="space-y-3">
              {footerLinks.products.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Column - 占 1 列 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.about.title}</h3>
            <ul className="space-y-3">
              {footerLinks.about.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Docs Column - 占 1 列 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.docs.title}</h3>
            <ul className="space-y-3">
              {footerLinks.docs.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Column - 占 1 列 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.blog.title}</h3>
            <ul className="space-y-3">
              {footerLinks.blog.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column - 占 1 列 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.contact.title}</h3>
            <ul className="space-y-3">
              {footerLinks.contact.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} TopAiPC. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}