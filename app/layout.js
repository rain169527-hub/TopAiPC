export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'
export const revalidate = 0

import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'TopAiPC | Enterprise AI Workstations & Server Systems',
  description: 'Custom AI Workstations, Mini AI PCs, and scalable AI Server Systems for business clients.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F17]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}