'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream-100/90 backdrop-blur-xl border-b border-cream-300/50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-teal-700 flex items-center justify-center group-hover:bg-teal-600 transition-colors">
              <span className="text-white font-display text-lg">J</span>
            </div>
            <span className="font-display text-xl text-ink-900">Jointly</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/#features"
              className="px-4 py-2 text-ink-600 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
            >
              Features
            </Link>
            <Link
              href="/faq"
              className="px-4 py-2 text-ink-600 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
            >
              FAQ
            </Link>
            <Link
              href="/privacy"
              className="px-4 py-2 text-ink-600 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
            >
              Privacy
            </Link>
            <div className="w-px h-6 bg-cream-300 mx-2" />
            <a
              href="https://apps.apple.com/app/jointly"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2 rounded-full bg-teal-700 text-white font-medium hover:bg-teal-600 transition-colors flex items-center gap-2 group"
            >
              Download
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-cream-200/50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? (
              <X size={24} className="text-ink-700" />
            ) : (
              <Menu size={24} className="text-ink-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-cream-200">
            <div className="flex flex-col space-y-1">
              <Link
                href="/#features"
                className="px-4 py-3 text-ink-700 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/faq"
                className="px-4 py-3 text-ink-700 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link
                href="/privacy"
                className="px-4 py-3 text-ink-700 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="px-4 py-3 text-ink-700 hover:text-ink-900 hover:bg-cream-200/50 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Terms
              </Link>
              <div className="pt-4">
                <a
                  href="https://apps.apple.com/app/jointly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-6 py-3 rounded-full bg-teal-700 text-white font-medium text-center hover:bg-teal-600 transition-colors"
                >
                  Download App
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
