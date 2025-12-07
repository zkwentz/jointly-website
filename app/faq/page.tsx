'use client'

import { useState } from 'react'
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'Download Jointly from the App Store and tap "Get Started." You\'ll be prompted to sign in with your Apple ID. This creates your account securely without needing to remember another password.',
        },
        {
          q: 'How do I connect with my partner?',
          a: 'After creating your account, go to Settings and tap "Invite Partner." You\'ll receive a unique 6-character code. Share this code with your partner, and they can enter it when they sign up or through their Settings. Once connected, you\'ll automatically share budget data.',
        },
        {
          q: 'Can I use Jointly without a partner?',
          a: 'Yes! While Jointly is designed for couples, you can use it as an individual budgeting app. Simply skip the partner invitation during setup. You can always add a partner later.',
        },
        {
          q: 'Is Jointly available for Android?',
          a: 'Currently, Jointly is only available for iOS devices (iPhone and iPad). We\'re considering Android development based on user demand.',
        },
      ],
    },
    {
      category: 'Budgets & Spending',
      questions: [
        {
          q: 'What\'s the difference between shared and personal budgets?',
          a: 'Shared budgets are visible to both partners and track joint expenses like groceries, dining out, or household items. Personal budgets are individual—only you see your personal spending, giving each partner some financial privacy.',
        },
        {
          q: 'How do budget refills work?',
          a: 'You can set budgets to automatically refill weekly or monthly. Weekly budgets refill on your chosen day (e.g., every Monday). Monthly budgets refill on a specific date each month. The refill resets your remaining amount back to your budget limit.',
        },
        {
          q: 'Can I create custom budget categories?',
          a: 'Yes! While Jointly comes with common categories like Groceries and Dining Out, you can create unlimited custom categories with your own names, icons, and colors.',
        },
        {
          q: 'How do I split a transaction between budgets?',
          a: 'When adding an expense, toggle the "Split" option. You can divide the transaction between multiple budgets, perfect for shopping trips that cover different categories.',
        },
      ],
    },
    {
      category: 'Premium Features',
      questions: [
        {
          q: 'What\'s included in the free version?',
          a: 'The free version includes up to 3 shared budgets, 1 personal budget per partner, transaction tracking, basic widgets, and partner syncing.',
        },
        {
          q: 'What do I get with Premium?',
          a: 'Premium unlocks unlimited budgets, advanced analytics with charts and trends, satisfaction tracking, custom budget icons and colors, and priority support.',
        },
        {
          q: 'How do I subscribe to Premium?',
          a: 'Go to Settings and tap "Upgrade to Premium." You can choose monthly or annual billing. Subscriptions are handled securely through the App Store.',
        },
        {
          q: 'Can I get a refund?',
          a: 'Refunds are handled by Apple through the App Store. Visit reportaproblem.apple.com to request a refund for your subscription.',
        },
        {
          q: 'Does my partner also need Premium?',
          a: 'No! If one partner has Premium, both partners in the couple get access to Premium features. Only one subscription is needed per couple.',
        },
      ],
    },
    {
      category: 'Data & Privacy',
      questions: [
        {
          q: 'Where is my data stored?',
          a: 'Your data is stored securely in Apple\'s CloudKit infrastructure, tied to your Apple ID. We don\'t store your financial data on our own servers.',
        },
        {
          q: 'Is my data encrypted?',
          a: 'Yes! CloudKit provides end-to-end encryption for your private data. Your information is encrypted both in transit and at rest.',
        },
        {
          q: 'Does Jointly connect to my bank account?',
          a: 'No, Jointly doesn\'t connect to bank accounts. You manually enter transactions, giving you complete control over what data is in the app.',
        },
        {
          q: 'Can I export my data?',
          a: 'Yes! Go to Settings > Export Data to download your transactions as a CSV file. This is useful for record-keeping or if you want to use the data in other apps.',
        },
        {
          q: 'How do I delete my account?',
          a: 'Go to Settings > Account > Delete Account. This will permanently delete all your data from CloudKit. Note: if you\'re connected to a partner, this will also remove the connection.',
        },
      ],
    },
    {
      category: 'Troubleshooting',
      questions: [
        {
          q: 'My data isn\'t syncing with my partner',
          a: 'First, ensure both devices are connected to the internet. Try pulling down to refresh on the home screen. If issues persist, try signing out and back in through Settings. CloudKit sync usually resolves within a few seconds.',
        },
        {
          q: 'Widgets aren\'t updating',
          a: 'Widgets update periodically based on iOS scheduling. Try removing and re-adding the widget. Make sure Jointly has permission to refresh in the background (Settings > General > Background App Refresh).',
        },
        {
          q: 'I forgot to add a transaction from yesterday',
          a: 'You can add transactions for past dates! When adding an expense, tap the date field to select a different date. The transaction will be properly categorized in your analytics.',
        },
        {
          q: 'My partner and I see different amounts',
          a: 'Budget amounts should sync instantly. If you see differences, pull down to refresh on both devices. The "computed amount" is calculated from all synced transactions, so make sure both partners have refreshed.',
        },
      ],
    },
  ]

  let globalIndex = 0

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-hero-gradient flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about Jointly
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.questions.map((faq) => {
                  const currentIndex = globalIndex++
                  const isOpen = openIndex === currentIndex

                  return (
                    <div
                      key={currentIndex}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : currentIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center p-8 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-6">
            We&apos;re here to help! Reach out to our support team.
          </p>
          <a
            href="mailto:support@jointlyapp.com"
            className="inline-flex items-center px-6 py-3 rounded-full bg-hero-gradient text-white font-medium hover:opacity-90 transition-opacity"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  )
}
