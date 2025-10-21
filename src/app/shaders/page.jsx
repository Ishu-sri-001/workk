
import React from 'react'
import PortfolioShowcase from '@/components/cards-template'

const ShadersPage = () => {
  const data = [
    {
      id: 1,
      title: 'Infinite Grid',
      type: 'shader',
      description: 'Sine-wave vertex animation in Three.js.',
      url: 'https://3d-exp.vercel.app/',
      color: 'from-teal-200 to-cyan-300',
    },
    {
      id: 2,
      title: 'Yuga effect',
      type: 'shader',
      description: 'An immersive WebGL experience featuring interactive pixel particles that react to cursor movement, creating smooth, fluid animations.',
      url: 'https://dsw-delta.vercel.app/',
      color: 'from-purple-200 to-violet-300',
    },
  ]
  return <PortfolioShowcase title="Shader Experiments" items={data} />
}

export default ShadersPage
