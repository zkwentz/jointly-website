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
  Star,
  ArrowRight,
} from 'lucide-react'

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-purple-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 mb-8">
              <Star className="w-4 h-4 text-yellow-500 mr-2" />
              <span className="text-sm font-medium text-gray-600">Trusted by couples everywhere</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Budget{' '}
              <span className="gradient-text">Together</span>,<br />
              Grow{' '}
              <span className="gradient-text">Together</span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              The modern budgeting app designed for couples. Track shared expenses,
              manage personal spending, and reach your financial goals as a team.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://apps.apple.com/app/jointly"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center px-8 py-4 rounded-full bg-hero-gradient text-white font-semibold shadow-lg hover:shadow-xl transition-all animate-pulse-glow"
              >
                <Smartphone className="w-5 h-5 mr-2" />
                Download for iOS
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#features"
                className="flex items-center px-8 py-4 rounded-full bg-white text-gray-900 font-semibold shadow-md hover:shadow-lg transition-all border border-gray-200"
              >
                Learn More
              </a>
            </div>

            {/* App Preview */}
            <div className="mt-16 relative">
              <div className="absolute inset-0 bg-hero-gradient opacity-10 blur-3xl rounded-full" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-500">Shared Budget</p>
                    <p className="text-2xl font-bold">$1,247.50</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-hero-gradient flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 mb-4">
                  <div className="bg-hero-gradient h-3 rounded-full" style={{ width: '65%' }} />
                </div>
                <p className="text-sm text-gray-500">65% of monthly budget remaining</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Budget{' '}
              <span className="gradient-text">Together</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Jointly makes it easy to manage your finances as a couple with powerful features
              designed for two.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="feature-card p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-pink-100 flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Shared Budgets</h3>
              <p className="text-gray-600">
                Create and manage budgets together. Both partners can add expenses and track
                spending in real-time with CloudKit sync.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                <Smartphone className="w-7 h-7 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personal Spending</h3>
              <p className="text-gray-600">
                Each partner gets their own personal budget. Keep some spending private while
                still working toward shared goals.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-pink-100 flex items-center justify-center mb-6">
                <PieChart className="w-7 h-7 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Beautiful Analytics</h3>
              <p className="text-gray-600">
                Visualize your spending with gorgeous charts. Track trends, compare periods,
                and understand where your money goes.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                <Bell className="w-7 h-7 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Widgets</h3>
              <p className="text-gray-600">
                Stay on top of your budget with beautiful home screen widgets. See your
                spending at a glance without opening the app.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="feature-card p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-pink-100 flex items-center justify-center mb-6">
                <Gift className="w-7 h-7 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Gift Tracking</h3>
              <p className="text-gray-600">
                Send virtual gifts to your partner from your personal budget. A fun way to
                surprise them while staying on budget.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="feature-card p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Automatic Refills</h3>
              <p className="text-gray-600">
                Set it and forget it. Budgets automatically refill weekly or monthly based on
                your preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Started in{' '}
              <span className="gradient-text">Minutes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Setting up Jointly is quick and easy. Start budgeting together today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-hero-gradient text-white text-2xl font-bold flex items-center justify-center mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Download & Sign Up</h3>
              <p className="text-gray-600">
                Download Jointly from the App Store and create your account in seconds using
                Sign in with Apple.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-hero-gradient text-white text-2xl font-bold flex items-center justify-center mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Invite Your Partner</h3>
              <p className="text-gray-600">
                Share your unique invite code with your partner. Once they join, you&apos;re
                automatically connected.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-hero-gradient text-white text-2xl font-bold flex items-center justify-center mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Start Budgeting</h3>
              <p className="text-gray-600">
                Set up your shared budgets and start tracking expenses together. Changes sync
                instantly between devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Privacy is{' '}
              <span className="gradient-text">Protected</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We take your financial data seriously. Here&apos;s how we keep it safe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">End-to-End Encryption</h3>
                <p className="text-gray-600">
                  Your data is encrypted using Apple&apos;s CloudKit, ensuring only you and your
                  partner can access it.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">No Data Selling</h3>
                <p className="text-gray-600">
                  We never sell your personal information or financial data to third parties.
                  Ever.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Apple Sign-In</h3>
                <p className="text-gray-600">
                  Use Sign in with Apple for secure, private authentication without sharing
                  your email.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">No Bank Connections</h3>
                <p className="text-gray-600">
                  Jointly doesn&apos;t connect to your bank. You control exactly what data enters
                  the app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-pink-500 to-purple-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 text-white/80 mx-auto mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Budget Together?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join thousands of couples who are reaching their financial goals together with Jointly.
          </p>
          <a
            href="https://apps.apple.com/app/jointly"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 rounded-full bg-white text-gray-900 font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Smartphone className="w-5 h-5 mr-2" />
            Download for Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>
    </div>
  )
}
