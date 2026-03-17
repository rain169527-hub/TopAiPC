import Link from 'next/link'
import { ArrowLeft, Check, AlertTriangle, Download, Tool } from 'lucide-react'

export const metadata = {
  title: 'Installation Guide | TopAiPC Documentation',
  description: 'Step-by-step installation instructions for TopAiPC systems',
}

const steps = [
  {
    title: 'Unboxing',
    content: `
      Carefully unbox your system and inspect all components:
      
      - Main unit/chassis
      - Power cables
      - Network cable
      - Documentation and warranty cards
      - Accessory box (screws, mounts, etc.)
      
      **Important:** Check for any shipping damage before proceeding.
    `,
  },
  {
    title: 'Physical Setup',
    content: `
      **For Workstations:**
      
      1. Place on a stable, flat surface
      2. Ensure adequate ventilation (at least 6 inches clearance)
      3. Connect monitor, keyboard, and mouse
      4. Connect power cable
      5. Connect network cable (Ethernet recommended)
      
      **For Rack-Mount Systems:**
      
      1. Install rack rails according to manual
      2. Slide unit into rack and secure
      3. Connect power (redundant PSUs if applicable)
      4. Connect network cables
      5. Connect KVM or remote management
    `,
  },
  {
    title: 'First Boot',
    content: `
      1. Press the power button
      2. Wait for POST (Power-On Self Test)
      3. Enter BIOS/UEFI if needed (Del/F2 key)
      4. Verify all components are detected
      5. Configure boot order if necessary
      6. Save and exit BIOS
    `,
  },
  {
    title: 'OS Installation',
    content: `
      **Ubuntu Linux (Recommended for AI):**
      
      1. Download Ubuntu 22.04 LTS from ubuntu.com
      2. Create bootable USB drive
      3. Boot from USB and follow installer
      4. Select "Minimal Installation" for servers
      5. Create user account
      6. Complete installation and reboot
      
      **Windows (Optional):**
      
      1. Download Windows 11 from Microsoft
      2. Create bootable USB drive
      3. Follow Windows installation wizard
      4. Install all drivers from manufacturer website
    `,
  },
  {
    title: 'Driver Installation',
    content: `
      **NVIDIA GPU Drivers:**
      
      1. Download latest drivers from nvidia.com
      2. For Linux:
         \`\`\`bash
         sudo apt update
         sudo apt install ubuntu-drivers-common
         sudo ubuntu-drivers autoinstall
         \`\`\`
      3. For Windows: Run installer and follow prompts
      4. Reboot after installation
      5. Verify with: \`nvidia-smi\`
      
      **CUDA Toolkit (Optional):**
      
      1. Download from developer.nvidia.com
      2. Follow installation instructions
      3. Verify CUDA installation
    `,
  },
  {
    title: 'Verification',
    content: `
      Run these commands to verify your setup:
      
      **Linux:**
      \`\`\`bash
      # Check GPU
      nvidia-smi
      
      # Check CUDA
      nvcc --version
      
      # Check system info
      lscpu
      free -h
      df -h
      \`\`\`
      
      **Windows:**
      \`\`\`powershell
      # Check GPU
      nvidia-smi
      
      # Check system info
      systeminfo
      \`\`\`
    `,
  },
]

const warnings = [
  'Always ground yourself before touching internal components',
  'Do not operate without proper cooling',
  'Use only provided or certified power cables',
  'Keep firmware and drivers up to date',
]

export default function InstallationPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/docs" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Docs
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Installation <span className="text-gradient">Guide</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Step-by-step instructions for setting up your TopAiPC system
          </p>
        </div>
      </section>

      {/* Warnings */}
      <section className="py-8 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-yellow-900/20 border border-yellow-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-yellow-500 mb-4 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Safety Warnings
            </h2>
            <ul className="space-y-2">
              {warnings.map((warning, index) => (
                <li key={index} className="flex items-start space-x-3 text-yellow-200">
                  <Check className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.title} className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white">{step.title}</h2>
                </div>
                <div className="prose prose-invert max-w-none">
                  {step.content.split('\n').map((line, i) => (
                    <p key={i} className="text-gray-300 mb-2 whitespace-pre-line">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Next Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/deployment-guide" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Deployment Guide</h3>
              <p className="text-gray-400 text-sm">Deploy AI models and applications</p>
            </Link>
            <Link href="/docs/guides" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Technical Guides</h3>
              <p className="text-gray-400 text-sm">Optimize your system performance</p>
            </Link>
            <Link href="/docs/faq" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">FAQ</h3>
              <p className="text-gray-400 text-sm">Common questions and answers</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}