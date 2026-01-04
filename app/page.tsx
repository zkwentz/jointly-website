import {
  Heart,
  Shield,
  Smartphone,
  Users,
  PieChart,
  Bell,
  Gift,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Lock,
  Zap,
} from 'lucide-react'

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section - Editorial, Asymmetric */}
      <section className="relative overflow-hidden">
        {/* Subtle mesh gradient background */}
        <div className="absolute inset-0 bg-mesh-gradient" />

        {/* Floating accent shapes */}
        <div className="absolute top-32 left-[10%] w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-slow" />
        <div className="absolute bottom-32 right-[15%] w-72 h-72 bg-gold-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            {/* Section label */}
            <div className="animate-fade-in-up">
              <span className="section-label text-teal-700">For Couples Who Budget</span>
            </div>

            {/* Headline - Large, Elegant Serif */}
            <h1 className="mt-6 text-display-lg md:text-display-xl font-display text-ink-900 animate-fade-in-up stagger-1">
              Finances,{' '}
              <span className="italic text-teal-700">together.</span>
            </h1>

            <p className="mt-8 text-xl md:text-2xl text-ink-600 leading-relaxed max-w-2xl animate-fade-in-up stagger-2">
              The modern budgeting app designed for couples. Track shared expenses,
              respect personal spending, and grow your wealth as a team.
            </p>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row items-start gap-4 animate-fade-in-up stagger-3">
              <a
                href="https://apps.apple.com/app/jointly"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center group"
              >
                <Smartphone className="w-5 h-5 mr-2" />
                Download for iOS
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#features"
                className="btn-secondary flex items-center"
              >
                Explore Features
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-16 flex items-center gap-6 animate-fade-in-up stagger-4">
              <div className="flex -space-x-2">
                {['bg-teal-500', 'bg-gold-500', 'bg-emerald-500', 'bg-teal-600'].map((bg, i) => (
                  <div key={i} className={`w-10 h-10 rounded-full ${bg} border-2 border-cream-100 flex items-center justify-center`}>
                    <span className="text-white text-xs font-medium">{['JK', 'AL', 'MR', 'SC'][i]}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-ink-900">Trusted by 2,000+ couples</p>
                <p className="text-sm text-ink-500">Managing their finances together</p>
              </div>
            </div>
          </div>

          {/* App Preview Card - Positioned right */}
          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-80">
            <div className="premium-card rounded-3xl p-6 animate-fade-in-up stagger-5">
              <div className="flex items-center justify-between mb-6">
                <span className="section-label text-ink-500">Total Remaining</span>
                <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal-700" />
                </div>
              </div>
              <p className="text-4xl font-display text-ink-900 mb-1">$1,247</p>
              <p className="text-sm text-ink-500 mb-6">of $2,000 monthly budget</p>

              {/* Progress bar */}
              <div className="w-full bg-cream-200 rounded-full h-2 mb-6">
                <div className="bg-teal-700 h-2 rounded-full transition-all duration-500" style={{ width: '62%' }} />
              </div>

              {/* Mini budget items */}
              <div className="space-y-3">
                {[
                  { name: 'Groceries', amount: '$320', color: 'bg-teal-500' },
                  { name: 'Dining', amount: '$185', color: 'bg-gold-500' },
                  { name: 'Entertainment', amount: '$92', color: 'bg-emerald-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${item.color}`} />
                      <span className="text-sm text-ink-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium text-ink-900">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 md:py-32 bg-white relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="max-w-2xl mb-20">
            <span className="section-label text-teal-700">Features</span>
            <h2 className="mt-4 text-display-md font-display text-ink-900 gold-accent">
              Everything you need to budget as one
            </h2>
            <p className="mt-6 text-lg text-ink-600 leading-relaxed">
              Jointly combines powerful budgeting tools with the flexibility couples need.
              Shared when you want, private when you need.
            </p>
          </div>

          {/* Feature grid - Asymmetric */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: 'Shared Budgets',
                description: 'Create categories together. Both partners track expenses in real-time with instant sync.',
                color: 'teal',
              },
              {
                icon: Lock,
                title: 'Personal Privacy',
                description: 'Your personal budget stays private. Share what you want, keep the rest to yourself.',
                color: 'gold',
              },
              {
                icon: PieChart,
                title: 'Visual Analytics',
                description: 'Understand your spending with beautiful charts. Track trends week over week.',
                color: 'teal',
              },
              {
                icon: Bell,
                title: 'Smart Widgets',
                description: 'Glanceable widgets for your home screen. See budgets without opening the app.',
                color: 'gold',
              },
              {
                icon: Gift,
                title: 'Partner Gifts',
                description: 'Send money to your partner from your personal budget. A thoughtful surprise.',
                color: 'teal',
              },
              {
                icon: Zap,
                title: 'Auto Refills',
                description: 'Budgets reset automatically on your schedule. Weekly or monthly, you choose.',
                color: 'gold',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="feature-card rounded-2xl p-8 group"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color === 'teal' ? 'bg-teal-50' : 'bg-gold-50'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color === 'teal' ? 'text-teal-700' : 'text-gold-600'}`} />
                </div>
                <h3 className="text-xl font-semibold text-ink-900 mb-3">{feature.title}</h3>
                <p className="text-ink-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Editorial Steps */}
      <section className="py-24 md:py-32 bg-cream-100 relative noise-overlay">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <span className="section-label text-teal-700">Getting Started</span>
            <h2 className="mt-4 text-display-md font-display text-ink-900">
              Three steps to financial harmony
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              {
                step: '01',
                title: 'Download & Sign Up',
                description: 'Get Jointly from the App Store. Create your account in seconds with Sign in with Apple.',
              },
              {
                step: '02',
                title: 'Invite Your Partner',
                description: 'Share your unique code. Once they join, you\'re automatically connected and synced.',
              },
              {
                step: '03',
                title: 'Start Budgeting',
                description: 'Set up your shared categories and personal budgets. Changes sync instantly.',
              },
            ].map((item, i) => (
              <div key={i} className="text-center md:text-left">
                <span className="text-6xl font-display text-teal-200">{item.step}</span>
                <h3 className="mt-4 text-xl font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-3 text-ink-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section - Clean Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div>
              <span className="section-label text-teal-700">Security & Privacy</span>
              <h2 className="mt-4 text-display-md font-display text-ink-900 gold-accent">
                Your data stays yours
              </h2>
              <p className="mt-6 text-lg text-ink-600 leading-relaxed">
                We built Jointly with privacy at its core. Your financial data is encrypted,
                never sold, and only accessible to you and your partner.
              </p>

              <div className="mt-10 space-y-6">
                {[
                  {
                    title: 'End-to-End Encryption',
                    description: 'Data encrypted with Apple\'s CloudKit. Only you and your partner can access it.',
                  },
                  {
                    title: 'No Data Selling',
                    description: 'We never sell your personal or financial information. Ever.',
                  },
                  {
                    title: 'No Bank Connections',
                    description: 'You control what enters the app. We don\'t connect to your bank.',
                  },
                  {
                    title: 'Sign in with Apple',
                    description: 'Secure authentication without sharing your email address.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center mt-0.5">
                      <CheckCircle className="w-4 h-4 text-teal-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink-900">{item.title}</h3>
                      <p className="text-ink-600 mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-gold-50 rounded-3xl transform rotate-3" />
              <div className="relative premium-card rounded-3xl p-8 md:p-12">
                <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-teal-700 mx-auto mb-8">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-display text-center text-ink-900 mb-4">
                  Bank-Level Security
                </h3>
                <p className="text-center text-ink-600 leading-relaxed">
                  Your financial data is protected with the same encryption standards
                  used by leading financial institutions.
                </p>

                {/* Trust badges */}
                <div className="mt-8 flex items-center justify-center gap-8">
                  <div className="text-center">
                    <p className="text-3xl font-display text-teal-700">256-bit</p>
                    <p className="text-sm text-ink-500 mt-1">Encryption</p>
                  </div>
                  <div className="w-px h-12 bg-cream-300" />
                  <div className="text-center">
                    <p className="text-3xl font-display text-teal-700">100%</p>
                    <p className="text-sm text-ink-500 mt-1">Private</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Premium Gradient */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-600" />

        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-8">
            <Heart className="w-8 h-8 text-gold-400" />
          </div>

          <h2 className="text-display-md md:text-display-lg font-display text-white mb-6">
            Ready to budget together?
          </h2>

          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Join thousands of couples building their financial future with Jointly.
            Free to start, powerful enough to grow with you.
          </p>

          <a
            href="https://apps.apple.com/app/jointly"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 rounded-full bg-white text-teal-800 font-semibold shadow-premium-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 group"
          >
            <Smartphone className="w-5 h-5 mr-2" />
            Download for Free
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>

          <p className="mt-6 text-sm text-white/60">
            Available on iOS. No credit card required.
          </p>
        </div>
      </section>
    </div>
  )
}
