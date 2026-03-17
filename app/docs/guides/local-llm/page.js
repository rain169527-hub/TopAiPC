import Link from 'next/link'
import { ArrowLeft, Check, Cpu, Memory, Download } from 'lucide-react'

export const metadata = {
  title: 'Local LLM Deployment Guide | TopAiPC Documentation',
  description: 'Learn how to deploy large language models on your local TopAiPC infrastructure',
}

const modelRequirements = [
  { model: 'Llama 2 7B', vram: '16GB', ram: '32GB', storage: '20GB' },
  { model: 'Llama 2 13B', vram: '24GB', ram: '64GB', storage: '40GB' },
  { model: 'Llama 2 70B', vram: '80GB+', ram: '128GB', storage: '140GB' },
  { model: 'Mistral 7B', vram: '16GB', ram: '32GB', storage: '20GB' },
  { model: 'Falcon 40B', vram: '48GB', ram: '64GB', storage: '80GB' },
]

const steps = [
  {
    title: '1. Install Required Software',
    content: `
      **For Linux:**
      \`\`\`bash
      # Install Python and pip
      sudo apt update
      sudo apt install python3 python3-pip
      
      # Install PyTorch with CUDA
      pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118
      \`\`\`
      
      **For Windows:**
      - Download Python 3.10+ from python.org
      - Install PyTorch from pytorch.org
    `,
  },
  {
    title: '2. Choose Your Framework',
    content: `
      **Option A: Hugging Face Transformers**
      \`\`\`bash
      pip install transformers accelerate
      \`\`\`
      
      **Option B: Ollama (Recommended for beginners)**
      \`\`\`bash
      curl -fsSL https://ollama.ai/install.sh | sh
      \`\`\`
      
      **Option C: vLLM (High performance)**
      \`\`\`bash
      pip install vllm
      \`\`\`
    `,
  },
  {
    title: '3. Download Model',
    content: `
      **Using Hugging Face:**
      \`\`\`python
      from transformers import AutoModelForCausalLM, AutoTokenizer
      
      model_name = "meta-llama/Llama-2-7b-hf"
      tokenizer = AutoTokenizer.from_pretrained(model_name)
      model = AutoModelForCausalLM.from_pretrained(model_name)
      \`\`\`
      
      **Using Ollama:**
      \`\`\`bash
      ollama pull llama2
      \`\`\`
    `,
  },
  {
    title: '4. Run Inference',
    content: `
      **Basic Inference:**
      \`\`\`python
      from transformers import pipeline
      
      generator = pipeline('text-generation', model=model, tokenizer=tokenizer)
      result = generator("Hello, how are you?", max_length=100)
      print(result[0]['generated_text'])
      \`\`\`
      
      **Using Ollama:**
      \`\`\`bash
      ollama run llama2 "Hello, how are you?"
      \`\`\`
    `,
  },
]

const tips = [
  'Use quantization (4-bit or 8-bit) to reduce VRAM requirements',
  'Enable GPU offloading for larger models',
  'Monitor VRAM usage with nvidia-smi',
  'Use batch processing for better throughput',
  'Consider model pruning for production deployments',
]

export default function LocalLLMPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/docs/guides" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Guides
          </Link>

          <div className="flex items-center space-x-4 mb-4">
            <div className="w-14 h-14 bg-gradient-accent rounded-xl flex items-center justify-center">
              <Cpu className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Local LLM <span className="text-gradient">Deployment</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl">
            Deploy and run large language models on your local TopAiPC infrastructure
          </p>
        </div>
      </section>

      {/* Model Requirements */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Model Requirements</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-[#0B0F17] border border-gray-800 rounded-xl">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="px-6 py-4 text-left text-white font-semibold">Model</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">VRAM</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">RAM</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">Storage</th>
                </tr>
              </thead>
              <tbody>
                {modelRequirements.map((req) => (
                  <tr key={req.model} className="border-b border-gray-800">
                    <td className="px-6 py-4 text-gray-300">{req.model}</td>
                    <td className="px-6 py-4 text-gray-300">{req.vram}</td>
                    <td className="px-6 py-4 text-gray-300">{req.ram}</td>
                    <td className="px-6 py-4 text-gray-300">{req.storage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Step-by-Step Guide</h2>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.title} className="bg-card border border-gray-800 rounded-xl p-8">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                </div>
                <div className="prose prose-invert max-w-none">
                  {step.content.split('\n').map((line, i) => (
                    <p key={i} className="text-gray-300 mb-2 whitespace-pre-line font-mono text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Performance Tips</h2>
          <div className="bg-[#0B0F17] border border-gray-800 rounded-xl p-8">
            <ul className="space-y-4">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Related Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/docs/guides/gpu-guide" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">GPU Guide</h3>
              <p className="text-gray-400 text-sm">Optimize GPU performance for LLMs</p>
            </Link>
            <Link href="/docs/guides/ai-hardware" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">AI Hardware</h3>
              <p className="text-gray-400 text-sm">Choose the right hardware</p>
            </Link>
            <Link href="/docs/faq" className="card-hover bg-card border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">FAQ</h3>
              <p className="text-gray-400 text-sm">Common LLM questions</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}