
import React from 'react'
import Link from 'next/link'
import { Globe, Sparkles, Code } from 'lucide-react'

const CategoriesPage = () => {
  const categories = [
    {
      id: 1,
      title: 'Websites',
      description: 'Modern websites with smooth scroll, animations & creative layouts.',
      href: '/websites',
      color: 'from-blue-200 to-indigo-300',
      icon: Globe,
    },
    {
      id: 2,
      title: 'Shaders',
      description: 'Interactive WebGL and Three.js shader experiments.',
      href: '/shaders',
      color: 'from-teal-200 to-cyan-300',
      icon: Code,
    },
    {
      id: 3,
      title: 'Effects',
      description: 'Creative text and hover effects using GSAP & CSS.',
      href: '/effects',
      color: 'from-rose-200 to-pink-300',
      icon: Sparkles,
    },
  ]

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-gray-800 overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center mb-20 animate-fade-in">
          <h1 className="text-6xl font-medium mb-6 text-gray-700">
            Explore Categories
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose a category to explore creative websites, shader experiments, and interactive effects.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className="group relative cursor-pointer block transform transition-all duration-300 hover:scale-[1.03]"
              >
                <div className={`rounded-2xl bg-white shadow-xl border border-gray-200 hover:border-blue-300 p-10 transition-all duration-300`}>
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${cat.color} w-fit mb-6`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <p className="text-gray-500 mb-6">{cat.description}</p>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-4 transition-all duration-300">
                    <span>View Projects</span>
                    <span>→</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CategoriesPage
