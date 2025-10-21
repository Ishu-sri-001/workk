
import React from 'react'
import PortfolioShowcase from '@/components/cards-template'

const WebsitesPage = () => {
  const data = [
    {
  id: 1,
  title: 'TrueKind',
  type: 'website',
  description: 'A modern skincare website featuring smooth scroll animations, soft gradients, and a clean, minimal aesthetic for an elegant brand experience.',
  url: 'https://truekind-pi.vercel.app/',
  color: 'from-blue-200 to-indigo-300',
},
{
  id: 2,
  title: 'Made With GSAP',
  type: 'website',
  description: 'An experimental showcase built entirely with GSAP, highlighting advanced motion effects, timeline animations, and creative transitions.',
  url: 'https://made-with-gsap.vercel.app/',
  color: 'from-emerald-200 to-green-300',
},
{
  id: 3,
  title: 'Magma',
  type: 'website',
  description: 'An interactive experience blending GSAP animations with 2D canvas visuals .',
  url: 'https://magmaaa.vercel.app/',
  color: 'from-orange-200 to-red-300',
},
    {
      id: 4,
      title: 'Heidelberg Materials',
      type: 'website',
      description: 'A smooth, interactive experience built with Three.js, WebGL, and GSAP, featuring particle geometry that dynamically disperses and forms on scroll with seamless infinite scrolling animations',
      url: 'https://heidelbergmaterials.vercel.app/',
      color: 'from-emerald-200 to-green-300',
    },
    {
  id: 5,
  title: 'Atoms Peachworld',
  type: 'website',
  description: 'An interactive 3D experience built with Three.js, React Three Fiber, Canvas, and GSAP, featuring three dynamic models and a fluidly animated sphere that moves seamlessly with scroll.',
  url: 'https://atom-peachworld.vercel.app/',
  color: 'from-orange-200 to-red-300',
},
  ]
  return <PortfolioShowcase title="Website Projects" items={data} />
}

export default WebsitesPage
