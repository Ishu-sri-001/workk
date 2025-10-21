
import React from 'react'
import PortfolioShowcase from '@/components/cards-template'

const EffectsPage = () => {
  const data = [
    {
      id: 1,
      title: 'Glitchy Text',
      type: 'effect',
      description: 'As you scroll, deeper layers shift more than foreground layers, creating a sense of depth. When scrolling stops, the text snaps back to its original position—keeping it readable.',
      url: 'https://3dexperiments.vercel.app/glitch-text/demo/v1',
      color: 'from-rose-200 to-pink-300',
    },
    {
      id: 2,
      title: 'Glitchy Text - 2',
      type: 'effect',
      description: 'It splits each text layer into characters. The top layers fly upward and then return; the bottom ones follow slightly delayed. The overlapping motion creates a scanline / data-glitch effect.',
      url: 'https://3dexperiments.vercel.app/glitch-text/demo/v2',
      color: 'from-amber-200 to-yellow-300',
    },
    {
      id: 3,
      title: '404',
      type: 'effect',
      description: 'A playful 404 page that detects inactivity — stay still for 3 seconds, and a quirky animated hand appears to gently guide (and redirect) you back.',
      url: 'https://dsw-delta.vercel.app/four-o-four',
       color: 'from-amber-200 to-yellow-300',
    }
  ]
  return <PortfolioShowcase title="Creative Effects" items={data} />
}

export default EffectsPage
