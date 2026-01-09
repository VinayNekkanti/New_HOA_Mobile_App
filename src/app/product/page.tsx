import Image from 'next/image';
import Link from 'next/link';

export default function ProductPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-green-950/20 dark:via-blue-950/20 dark:to-purple-950/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-200/30 dark:bg-green-800/20 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              HOA App
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground">
              Everything your community needs, in one powerful app
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://apps.apple.com/us/app/hoa/id6447296089"
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl hover:scale-105 transition-transform shadow-lg text-lg font-semibold"
              >
                <span className="text-3xl">🍎</span>
                <div className="text-left">
                  <div className="text-xs opacity-80">Download on</div>
                  <div className="text-xl">App Store</div>
                </div>
              </Link>
              <Link
                href="https://play.google.com/store/apps/details?id=com.hoaalchemy.hoa.plus"
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl hover:scale-105 transition-transform shadow-lg text-lg font-semibold"
              >
                <span className="text-3xl">▶️</span>
                <div className="text-left">
                  <div className="text-xs opacity-80">Get it on</div>
                  <div className="text-xl">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 1: Live Financial Transparency */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                  <span className="text-2xl">💰</span>
                  <span className="text-sm font-semibold text-green-700 dark:text-green-300">
                    Financial Transparency
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  See Every Dollar, In Real-Time
                </h2>
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Access live bank balances, track every transaction, and view detailed financial 
                reports instantly. Board members and residents stay informed with complete visibility 
                into HOA finances—no more waiting for monthly statements.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400">✓</span>
                  </span>
                  <span className="text-lg">Live bank account balances updated daily</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400">✓</span>
                  </span>
                  <span className="text-lg">Detailed transaction history and categorization</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400">✓</span>
                  </span>
                  <span className="text-lg">Statutory financial reporting for compliance</span>
                </li>
              </ul>
            </div>

            {/* IMAGE PLACEHOLDER 1 */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 border border-gray-200 dark:border-gray-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-6xl mb-4 block">💳</span>
                    <p className="text-xl font-bold mb-2">Add Financial Dashboard Screenshot</p>
                    <p className="text-sm text-muted-foreground">
                      Recommended: 1200x900px<br />
                      Path: /images/product/financial-dashboard.png
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Vendor Management (Reversed Layout) */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* IMAGE PLACEHOLDER 2 */}
            <div className="relative lg:order-1">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 border border-gray-200 dark:border-gray-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-6xl mb-4 block">📍</span>
                    <p className="text-xl font-bold mb-2">Add Vendor Tracking Screenshot</p>
                    <p className="text-sm text-muted-foreground">
                      Recommended: 1200x900px<br />
                      Path: /images/product/vendor-tracking.png
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <span className="text-2xl">📍</span>
                  <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                    Vendor Management
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  Track Vendors With Live Location
                </h2>
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Know exactly when vendors arrive and where they're working. Real-time GPS tracking 
                creates breadcrumb trails, automated check-ins notify residents, and vendor 
                scheduling becomes effortless for everyone involved.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <span className="text-blue-600 dark:text-blue-400">✓</span>
                  </span>
                  <span className="text-lg">Real-time GPS location tracking with breadcrumb trails</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <span className="text-blue-600 dark:text-blue-400">✓</span>
                  </span>
                  <span className="text-lg">Automated check-in/check-out notifications</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <span className="text-blue-600 dark:text-blue-400">✓</span>
                  </span>
                  <span className="text-lg">Vendor calendar with service history</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3: Communications */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                  <span className="text-2xl">📱</span>
                  <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">
                    Communications
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  Reach Everyone, Instantly
                </h2>
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Send messages that actually get read. Multi-channel delivery via SMS, email, and 
                push notifications ensures important updates reach every resident. From emergency 
                alerts to community announcements, communication has never been easier.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <span className="text-purple-600 dark:text-purple-400">✓</span>
                  </span>
                  <span className="text-lg">SMS, email, and push notifications in one message</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <span className="text-purple-600 dark:text-purple-400">✓</span>
                  </span>
                  <span className="text-lg">Emergency broadcast alerts for urgent situations</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <span className="text-purple-600 dark:text-purple-400">✓</span>
                  </span>
                  <span className="text-lg">Read receipts and delivery confirmation</span>
                </li>
              </ul>
            </div>

            {/* IMAGE PLACEHOLDER 3 */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 border border-gray-200 dark:border-gray-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-6xl mb-4 block">💬</span>
                    <p className="text-xl font-bold mb-2">Add Communications Screenshot</p>
                    <p className="text-sm text-muted-foreground">
                      Recommended: 1200x900px<br />
                      Path: /images/product/communications.png
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 4: Security & Access Control (Reversed) */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* IMAGE PLACEHOLDER 4 */}
            <div className="relative lg:order-1">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 border border-gray-200 dark:border-gray-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-6xl mb-4 block">🔒</span>
                    <p className="text-xl font-bold mb-2">Add Security Dashboard Screenshot</p>
                    <p className="text-sm text-muted-foreground">
                      Recommended: 1200x900px<br />
                      Path: /images/product/security.png
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full">
                  <span className="text-2xl">🔒</span>
                  <span className="text-sm font-semibold text-orange-700 dark:text-orange-300">
                    Security & Access
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  Protect Your Community 24/7
                </h2>
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Monitor common areas with integrated security camera feeds, manage gate access 
                remotely, and receive instant alerts for any unusual activity. Your community's 
                safety is always just a tap away.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <span className="text-orange-600 dark:text-orange-400">✓</span>
                  </span>
                  <span className="text-lg">Live security camera feeds from your phone</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <span className="text-orange-600 dark:text-orange-400">✓</span>
                  </span>
                  <span className="text-lg">Remote gate and door access control</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <span className="text-orange-600 dark:text-orange-400">✓</span>
                  </span>
                  <span className="text-lg">Instant security alerts and incident reports</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Trusted By Communities Nationwide
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Join thousands of residents and board members who've simplified their HOA management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-3xl bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border border-gray-200 dark:border-gray-700">
              <div className="text-5xl md:text-6xl font-bold text-green-600 dark:text-green-400 mb-4">
                10,000+
              </div>
              <div className="text-xl font-semibold">Active Users</div>
            </div>
            
            <div className="text-center p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border border-gray-200 dark:border-gray-700">
              <div className="text-5xl md:text-6xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                500+
              </div>
              <div className="text-xl font-semibold">Communities</div>
            </div>
            
            <div className="text-center p-8 rounded-3xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border border-gray-200 dark:border-gray-700">
              <div className="text-5xl md:text-6xl font-bold text-purple-600 dark:text-purple-400 mb-4">
                98%
              </div>
              <div className="text-xl font-semibold">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-blue-600 dark:from-green-600 dark:to-blue-700" />
        <div className="container relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready To Transform Your Community?
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90">
            Download the HOA App today and experience modern community management
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://apps.apple.com/us/app/hoa/id6447296089"
              target="_blank"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-2xl hover:scale-105 transition-transform shadow-lg text-lg font-semibold"
            >
              <span className="text-3xl">🍎</span>
              <div className="text-left">
                <div className="text-xs opacity-60">Download on</div>
                <div className="text-xl">App Store</div>
              </div>
            </Link>
            <Link
              href="https://play.google.com/store/apps/details?id=com.hoaalchemy.hoa.plus"
              target="_blank"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-2xl hover:scale-105 transition-transform shadow-lg text-lg font-semibold"
            >
              <span className="text-3xl">▶️</span>
              <div className="text-left">
                <div className="text-xs opacity-60">Get it on</div>
                <div className="text-xl">Google Play</div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}