export const products = [
  {
    id: 'ai-workstation',
    name: 'AI Workstation',
    description: 'High-performance workstation for AI development and machine learning',
    price: 'From $4,999',
    image: '/images/ai-workstation.jpg',
    features: [
      'NVIDIA RTX 4090 / A6000',
      'Up to 128GB DDR5 RAM',
      'Up to 4TB NVMe SSD',
      'Intel Core i9 / AMD Threadripper',
    ],
    href: '/products/ai-workstation',
  },
  {
    id: 'mini-ai-pc',
    name: 'Mini AI PC',
    description: 'Compact AI computer for edge computing and space-constrained deployments',
    price: 'From $1,999',
    image: '/images/mini-ai-pc.jpg',
    features: [
      'NVIDIA Jetson / RTX A2000',
      'Up to 64GB DDR5 RAM',
      'Up to 2TB NVMe SSD',
      'Ultra-compact form factor',
    ],
    href: '/products/mini-ai-pc',
  },
  {
    id: 'server-systems',
    name: 'AI Server Systems',
    description: 'Enterprise-grade server solutions for production AI workloads',
    price: 'From $15,999',
    image: '/images/server-systems.jpg',
    features: [
      'Up to 8x NVIDIA H100 / A100',
      'Up to 2TB DDR5 ECC RAM',
      'Up to 100TB Storage',
      'Dual Intel Xeon / AMD EPYC',
    ],
    href: '/products/server-systems',
    subProducts: [
      {
        id: 'edge-ai-system',
        name: 'Edge AI System',
        href: '/products/server-systems/edge-ai-system',
      },
      {
        id: 'enterprise-ai-system',
        name: 'Enterprise AI System',
        href: '/products/server-systems/enterprise-ai-system',
      },
    ],
  },
]

export const getProductBySlug = (slug) => {
  return products.find((product) => product.id === slug)
}

export const getAllProducts = () => {
  return products
}