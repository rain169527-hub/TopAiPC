import Link from 'next/link'
import { ArrowLeft, Download, FileText, Cpu, HardDrive } from 'lucide-react'

export const metadata = {
  title: 'Download Center | TopAiPC Documentation',
  description: 'Download drivers, manuals, and software tools for TopAiPC systems',
}

const downloads = [
  {
    icon: Cpu,
    category: 'GPU Drivers',
    items: [
      { name: 'NVIDIA Driver 535.104 (Linux)', size: '285 MB', type: '.run' },
      { name: 'NVIDIA Driver 535.104 (Windows)', size: '625 MB', type: '.exe' },
      { name: 'CUDA Toolkit 12.2', size: '2.1 GB', type: '.run' },
      { name: 'cuDNN 8.9', size: '580 MB', type: '.tar.xz' },
    ],
  },
  {
    icon: FileText,
    category: 'Documentation',
    items: [
      { name: 'Quick Start Guide', size: '2.5 MB', type: '.pdf' },
      { name: 'User Manual', size: '15 MB', type: '.pdf' },
      { name: 'Hardware Specifications', size: '1.2 MB', type: '.pdf' },
      { name: 'Warranty Information', size: '850 KB', type: '.pdf' },
    ],
  },
  {
    icon: HardDrive,
    category: 'Software Tools',
    items: [
      { name: 'TopAiPC System Monitor', size: '45 MB', type: '.deb' },
      { name: 'GPU Management Tool', size: '28 MB', type: '.deb' },
      { name: 'Remote Access Client', size: '65 MB', type: '.exe' },
      { name: 'Firmware Update Utility', size: '12 MB', type: '.bin' },
    ],
  },
]

const resources = [
  {
    title: 'BIOS/UEFI Updates',
    description: 'Latest firmware updates for your system',
    link: '/contact',
  },
  {
    title: 'Operating System Images',
    description: 'Pre-configured Ubuntu images optimized for AI',
    link: '/contact',
  },
  {
    title: 'Configuration Scripts',
    description: 'Automated setup scripts for common AI frameworks',
    link: '/docs/guides',
  },
]

export default function DownloadPage() {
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
              <Download className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Download <span className="text-gradient">Center</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl">
            Download drivers, manuals, and software tools for your TopAiPC system
          </p>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {downloads.map((section) => (
            <div key={section.category} className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{section.category}</h2>
              </div>
              <div className="bg-[#0B0F17] border border-gray-800 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="px-6 py-4 text-left text-gray-400 font-semibold">Name</th>
                      <th className="px-6 py-4 text-left text-gray-400 font-semibold">Size</th>
                      <th className="px-6 py-4 text-left text-gray-400 font-semibold">Type</th>
                      <th className="px-6 py-4 text-left text-gray-400 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.items.map((item, index) => (
                      <tr key={index} className="border-b border-gray-800 last:border-0">
                        <td className="px-6 py-4 text-gray-300">{item.name}</td>
                        <td className="px-6 py-4 text-gray-400 text-sm">{item.size}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-gradient font-semibold flex items-center hover:opacity-80 transition-opacity">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <Link
                key={resource.title}
                href={resource.link}
                className="card-hover bg-card border border-gray-800 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-2">{resource.title}</h3>
                <p className="text-gray-400 text-sm">{resource.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need Help Finding Something?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Contact our support team for assistance with downloads and installations
          </p>
          <Link
            href="/contact"
            className="btn-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg"
          >
            Contact Support
          </Link>
        </div>
      </section>
    </div>
  )
}