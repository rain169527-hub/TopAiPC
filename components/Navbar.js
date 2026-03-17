'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Home' },
  {
    href: '/products',
    label: 'Products',
    dropdown: [
      { href: '/products/mini-ai-pc', label: 'Mini AI PC' },
      { href: '/products/ai-workstation', label: 'AI Workstation' },
      {
        href: '#',
        label: 'AI Server Systems',
        children: [
          { href: '/products/server-systems/edge-ai-system', label: 'Edge AI System' },
          { href: '/products/server-systems/enterprise-ai-system', label: 'Enterprise AI System' },
        ],
      },
      {
        href: '#',
        label: 'Solutions',
        children: [
          { href: '/solutions/private-llm', label: 'Private LLM Deployment' },
          { href: '/solutions/rag-knowledge-base', label: 'RAG Knowledge Base' },
          { href: '/solutions/ai-development-workstation', label: 'AI Development Workstation' },
          { href: '/solutions/edge-ai-computing', label: 'Edge AI Computing' },
        ],
      },
      {
        href: '#',
        label: 'Case Studies',
        children: [
          { href: '/case-studies/video-testimonials', label: 'Video Testimonials' },
          { href: '/case-studies/pdf-studies', label: 'PDF Case Studies' },
          {
            href: '/case-studies/industries',
            label: 'By Industry',
            children: [
              { href: '/case-studies/industries/healthcare', label: 'Healthcare' },
              { href: '/case-studies/industries/finance', label: 'Finance' },
              { href: '/case-studies/industries/research', label: 'Research' },
              { href: '/case-studies/industries/enterprise', label: 'Enterprise' },
            ],
          },
        ],
      },
    ],
  },
  {
    href: '/about',
    label: 'About',
    dropdown: [
      { href: '/about/company', label: 'Company' },
      { href: '/about/partners', label: 'Partners' },
    ],
  },
  {
    href: '/docs',
    label: 'Docs',
    dropdown: [
      { href: '/docs/quick-start', label: 'Quick Start' },
      { href: '/docs/guides', label: 'Guides' },
      { href: '/docs/faq', label: 'FAQ' },
      { href: '/docs/download', label: 'Download' },
    ],
  },
  {
    href: '/blog',
    label: 'Blog',
    dropdown: [
      { href: '/blog/ai-industry', label: 'AI Industry' },
      { href: '/blog/tutorials', label: 'Tutorials' },
      { href: '/blog/product-updates', label: 'Product Updates' },
    ],
  },
  {
    href: '/contact',
    label: 'Contact',
    dropdown: [
      { href: '/contact', label: 'Consulting' },
      {
        href: '/service/support',
        label: 'Service',
        children: [
          { href: '/service/support', label: 'Support' },
          { href: '/service/deployment', label: 'Deployment' },
          { href: '/service/maintenance', label: 'Maintenance' },
        ],
      },
    ],
  },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const dropdownTimeoutRef = useRef(null)
  const submenuTimeoutRef = useRef(null)

  const handleMouseEnter = (label) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
      dropdownTimeoutRef.current = null
    }
    setOpenDropdown(label)
  }

  const handleMouseLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 300)
  }

  const handleSubmenuEnter = (label) => {
    if (submenuTimeoutRef.current) {
      clearTimeout(submenuTimeoutRef.current)
      submenuTimeoutRef.current = null
    }
    setOpenSubmenu(label)
  }

  const handleSubmenuLeave = () => {
    if (submenuTimeoutRef.current) {
      clearTimeout(submenuTimeoutRef.current)
    }
    submenuTimeoutRef.current = setTimeout(() => {
      setOpenSubmenu(null)
    }, 300)
  }

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current)
      }
      if (submenuTimeoutRef.current) {
        clearTimeout(submenuTimeoutRef.current)
      }
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F17]/80 backdrop-blur-md border-b border-gray-800">
      <style jsx global>{`
        @keyframes breathe-scale {
          0%, 100% {
            transform: scale(0.85);
          }
          50% {
            transform: scale(1.05);
          }
        }
        @keyframes breathe-glow {
          0%, 100% {
            drop-shadow: 0 0 3px rgba(147,51,234,0.2);
          }
          50% {
            drop-shadow: 0 0 16px rgba(147,51,234,0.7);
          }
        }
        .logo-breathe {
          animation: breathe-scale 3s ease-in-out infinite;
        }
        .logo-text-breathe {
          animation: breathe-scale 3s ease-in-out infinite, breathe-glow 3s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="relative w-10 h-10 logo-breathe">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-xl shadow-lg shadow-blue-500/30" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent rounded-xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-2xl">T</span>
              </div>
            </div>
            <div className="logo-text-breathe">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-200 via-purple-200 to-cyan-200 bg-clip-text text-transparent drop-shadow-[0_0_3px_rgba(147,51,234,0.2)] group-hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.6)] transition-all duration-300">
                TopAiPC
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                onMouseLeave={item.dropdown && handleMouseLeave}
              >
                {item.href === '#' ? (
                  <div className="px-4 py-2 text-gray-300 cursor-default flex items-center space-x-1 rounded-lg">
                    <span className="text-lg font-medium">{item.label}</span>
                    {item.dropdown && <ChevronDown className="w-4 h-4" />}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-gray-300 hover:text-white transition-colors flex items-center space-x-1 rounded-lg hover:bg-gray-800"
                  >
                    <span className="text-lg font-medium">{item.label}</span>
                    {item.dropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>
                )}

                {item.dropdown && openDropdown === item.label && (
                  <div 
                    className="absolute top-full left-0 mt-0 w-64 bg-gradient-to-br from-blue-900/90 via-purple-900/80 to-cyan-900/85 border border-blue-500/50 rounded-xl shadow-2xl shadow-blue-500/30 py-2 z-50 backdrop-blur-xl"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {item.dropdown.map((subItem) => (
                      <div 
                        key={subItem.label}
                        className="relative"
                        onMouseEnter={() => subItem.children && handleSubmenuEnter(subItem.label)}
                        onMouseLeave={subItem.children && handleSubmenuLeave}
                      >
                        <Link
                          href={subItem.href}
                          className="group/menu block px-4 py-3 text-gray-300 transition-all duration-300 rounded-lg mx-2 hover:scale-105"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium group-hover/menu:bg-gradient-to-r group-hover/menu:from-yellow-400 group-hover/menu:via-amber-300 group-hover/menu:to-yellow-500 group-hover/menu:bg-clip-text group-hover/menu:text-transparent group-hover/menu:drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]">
                              {subItem.label}
                            </span>
                            {subItem.children && (
                              <ChevronRight className="w-4 h-4 text-gray-500 group-hover/menu:text-yellow-400 transition-colors" />
                            )}
                          </div>
                        </Link>
                        {subItem.children && openSubmenu === subItem.label && (
                          <div 
                            className="absolute left-full top-0 ml-2 w-56 bg-gradient-to-br from-blue-900/95 via-purple-900/90 to-cyan-900/90 border border-blue-500/50 rounded-xl shadow-2xl shadow-blue-500/30 py-2 z-50 backdrop-blur-xl"
                            onMouseEnter={() => handleSubmenuEnter(subItem.label)}
                            onMouseLeave={handleSubmenuLeave}
                          >
                            {subItem.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="group/submenu block px-4 py-2.5 text-sm text-gray-300 transition-all duration-300 rounded-lg mx-2 hover:scale-105"
                              >
                                <span className="group-hover/submenu:bg-gradient-to-r group-hover/submenu:from-yellow-400 group-hover/submenu:via-amber-300 group-hover/submenu:to-yellow-500 group-hover/submenu:bg-clip-text group-hover/submenu:text-transparent group-hover/submenu:drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]">
                                  {child.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
            >
              Get Started
            </Link>
          </div>

          <button
            className="md:hidden text-gray-300 hover:text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <MobileNavItem 
                  key={item.label} 
                  item={item} 
                  onClose={() => setMobileMenuOpen(false)} 
                />
              ))}
              <Link
                href="/contact"
                className="mt-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold text-center mx-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function MobileNavItem({ item, onClose }) {
  const [isOpen, setIsOpen] = useState(false)

  if (!item.dropdown) {
    return (
      <Link
        href={item.href}
        className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors mx-4"
        onClick={onClose}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div className="mx-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
      >
        <span className="text-lg font-medium">{item.label}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="ml-4 space-y-1 border-l-2 border-blue-500/50 pl-3">
          {item.dropdown.map((subItem) => (
            <div key={subItem.label}>
              <Link
                href={subItem.href}
                className="group block px-3 py-2 text-gray-400 transition-all duration-300 rounded hover:scale-105"
                onClick={onClose}
              >
                <span className="group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:via-amber-300 group-hover:to-yellow-500 group-hover:bg-clip-text group-hover:text-transparent group-hover:drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]">
                  {subItem.label}
                </span>
              </Link>
              {subItem.children && (
                <div className="ml-3 space-y-1 border-l border-blue-500/30 pl-3">
                  {subItem.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="group block px-3 py-2 text-sm text-gray-500 transition-all duration-300 rounded hover:scale-105"
                      onClick={onClose}
                    >
                      <span className="group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:via-amber-300 group-hover:to-yellow-500 group-hover:bg-clip-text group-hover:text-transparent group-hover:drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]">
                        {child.label}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}