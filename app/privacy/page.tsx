import { Shield } from 'lucide-react'

export const metadata = {
  title: 'Privacy Policy - Jointly',
  description: 'Privacy Policy for Jointly - Couples Budgeting App',
}

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-hero-gradient flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: December 6, 2024</p>
        </div>

        {/* Content */}
        <div className="legal-content prose prose-gray max-w-none">
          <p>
            Jointly (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.
          </p>

          <h2>Information We Collect</h2>

          <h3>Information You Provide</h3>
          <p>When you use Jointly, you may provide us with:</p>
          <ul>
            <li>Account information (name, email address via Sign in with Apple)</li>
            <li>Budget categories and amounts</li>
            <li>Transaction data (amounts, categories, locations, notes)</li>
            <li>Partner connection information (invite codes)</li>
            <li>Avatar and display preferences</li>
          </ul>

          <h3>Information Collected Automatically</h3>
          <p>We may automatically collect:</p>
          <ul>
            <li>Device information (device type, operating system)</li>
            <li>App usage data (features used, session duration)</li>
            <li>Crash reports and performance data</li>
          </ul>

          <h3>Location Information</h3>
          <p>
            With your permission, we may collect location data to suggest nearby merchants when adding transactions. This is optional and can be disabled at any time in your device settings.
          </p>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide and maintain the Jointly app</li>
            <li>Sync your data between you and your partner</li>
            <li>Process and store your budget and transaction data</li>
            <li>Send you notifications about your budgets (if enabled)</li>
            <li>Improve and optimize our app</li>
            <li>Respond to your requests or questions</li>
          </ul>

          <h2>Data Storage and Security</h2>
          <p>
            Your data is stored securely using Apple&apos;s CloudKit infrastructure. CloudKit provides:
          </p>
          <ul>
            <li>End-to-end encryption for private data</li>
            <li>Secure data transmission using TLS</li>
            <li>Data stored in Apple&apos;s secure data centers</li>
            <li>Authentication through your Apple ID</li>
          </ul>
          <p>
            We do not store your financial data on our own servers. All budget and transaction data is stored directly in your iCloud account through CloudKit.
          </p>

          <h2>Data Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. Your data may be shared only in the following circumstances:</p>
          <ul>
            <li><strong>With Your Partner:</strong> Budget and transaction data is shared with your connected partner through CloudKit.</li>
            <li><strong>Service Providers:</strong> We may use third-party services for analytics and crash reporting. These services receive anonymized data only.</li>
            <li><strong>Legal Requirements:</strong> We may disclose information if required by law or to protect our rights.</li>
          </ul>

          <h2>Your Rights and Choices</h2>
          <p>You have the right to:</p>
          <ul>
            <li><strong>Access Your Data:</strong> View all your data within the app</li>
            <li><strong>Delete Your Data:</strong> Delete your account and all associated data</li>
            <li><strong>Opt Out:</strong> Disable location services and notifications</li>
            <li><strong>Data Portability:</strong> Export your transaction history</li>
          </ul>

          <h2>Children&apos;s Privacy</h2>
          <p>
            Jointly is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            Jointly uses the following third-party services:
          </p>
          <ul>
            <li><strong>Apple CloudKit:</strong> For secure data storage and sync</li>
            <li><strong>Apple StoreKit:</strong> For in-app purchases</li>
            <li><strong>Apple MapKit:</strong> For location suggestions (optional)</li>
          </ul>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data practices, please contact us at:
          </p>
          <ul>
            <li>Email: privacy@jointlyapp.com</li>
          </ul>

          <h2>California Privacy Rights</h2>
          <p>
            If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA). You have the right to request disclosure of the categories and specific pieces of personal information we have collected about you, the categories of sources from which we collect personal information, and the business purposes for collecting your personal information.
          </p>

          <h2>International Users</h2>
          <p>
            If you are accessing Jointly from outside the United States, please be aware that your information may be transferred to, stored, and processed in the United States where our servers are located and our central database is operated. By using the app, you consent to this transfer.
          </p>
        </div>
      </div>
    </div>
  )
}
