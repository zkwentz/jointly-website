import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink-900 text-cream-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center">
                <span className="text-white font-display text-xl">J</span>
              </div>
              <span className="font-display text-2xl text-white">Jointly</span>
            </div>
            <p className="text-cream-400 max-w-md leading-relaxed">
              The modern budgeting app designed for couples. Track shared expenses,
              manage personal spending, and reach your financial goals together.
            </p>

            {/* App Store badge placeholder */}
            <a
              href="https://apps.apple.com/app/jointly"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-6 px-5 py-3 rounded-xl bg-ink-800 hover:bg-ink-700 transition-colors"
            >
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-xs text-cream-400">Download on the</p>
                <p className="text-sm font-medium text-white">App Store</p>
              </div>
            </a>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-label uppercase tracking-widest text-cream-500 mb-6">Product</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/#features" className="text-cream-300 hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-cream-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <a
                  href="https://apps.apple.com/app/jointly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream-300 hover:text-white transition-colors"
                >
                  Download
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-label uppercase tracking-widest text-cream-500 mb-6">Legal</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/privacy" className="text-cream-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-cream-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ink-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cream-500">
            © {currentYear} Jointly. All rights reserved.
          </p>
          <p className="text-sm text-cream-500 flex items-center">
            Made with{' '}
            <Heart className="w-4 h-4 mx-1.5 text-gold-500 fill-gold-500" />
            for couples everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
