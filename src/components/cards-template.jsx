'use client'
import React, { useState, useEffect, useRef } from 'react'
import { ExternalLink } from 'lucide-react'

const PortfolioShowcase = ({ title, items }) => {
  const [hoveredId, setHoveredId] = useState(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const rect = card.getBoundingClientRect()
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          const dx = (e.clientX - centerX) / 30
          const dy = (e.clientY - centerY) / 30
          if (hoveredId === items[index].id)
            card.style.transform = `perspective(1000px) rotateY(${dx}deg) rotateX(${-dy}deg) scale(1.05)`
          else card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)'
        }
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [hoveredId, items])

  const openLink = (url) => window.open(url, '_blank', 'noopener,noreferrer')

  return (
    <div className="min-h-screen pb-[4vw] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-gray-800 overflow-hidden">
      {/* Cursor */}
      <div
        className="fixed w-8 h-8 border-2 border-blue-400 rounded-full pointer-events-none z-50 mix-blend-multiply transition-transform duration-150"
        style={{
          left: cursorPos.x - 16,
          top: cursorPos.y - 16,
          transform: hoveredId ? 'scale(2)' : 'scale(1)',
        }}
      />

      {/* Title */}
      <div className="text-center py-20 animate-fade-in">
        <h1 className="text-7xl font-medium mb-6 text-gray-600">
          {title}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore creative works from this category
        </p>
      </div>

      {/* Grid */}
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {items.map((item, i) => (
          <div
            key={item.id}
            ref={(el) => (cardsRef.current[i] = el)}
            className="group relative cursor-pointer transition-all duration-300 ease-out"
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => openLink(item.url)}
          >
            <div className="relative h-80 rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl border border-gray-200 hover:border-blue-300 transition-all duration-300">
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="relative h-full p-8 flex flex-col justify-between z-10">
                <div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
                <div className="flex items-center gap-2 text-blue-600 group-hover:gap-4 transition-all duration-300">
                  <span className="text-sm font-semibold">View Project</span>
                  <ExternalLink className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PortfolioShowcase
