import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 via-blue-50 to-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6">🌍✈️🌙</div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Beat Jet Lag{' '}
            <span className="text-teal-600">Scientifically</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            SleepShift uses the Phase Response Curve (PRC) method — the same science used by
            NASA and elite athletes — to create a personalized light exposure plan that shifts
            your circadian clock before and after your flight.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-teal-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-teal-700 transition-colors shadow-md"
            >
              Get Started Free
            </Link>
            <a
              href="#how-it-works"
              className="border-2 border-teal-600 text-teal-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-teal-50 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">☀️</div>
            <h3 className="text-lg font-semibold mb-2">Light Exposure Timing</h3>
            <p className="text-gray-600 text-sm">
              Get precise windows for seeking and avoiding light to advance or delay your
              internal clock.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-3">😴</div>
            <h3 className="text-lg font-semibold mb-2">Optimized Sleep Windows</h3>
            <p className="text-gray-600 text-sm">
              Gradually shift your sleep schedule days before departure for a smoother transition.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-3">📅</div>
            <h3 className="text-lg font-semibold mb-2">Calendar Export</h3>
            <p className="text-gray-600 text-sm">
              Export your entire plan to Apple Calendar, Google Calendar, or Outlook with
              one click.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Enter Your Flight Details</h3>
                <p className="text-gray-600">
                  Input your flight number and date. SleepShift looks up departure/arrival times
                  automatically, or you can enter them manually.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Set Your Sleep Profile</h3>
                <p className="text-gray-600">
                  Tell us your habitual bedtime, wake time, and chronotype (early bird or night owl).
                  This personalizes the PRC calculations to your biological clock.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Follow Your Personalized Plan</h3>
                <p className="text-gray-600">
                  Receive a day-by-day schedule starting 3 days before your flight through 5 days
                  after arrival, with specific times to seek light, avoid light, and sleep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Science */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">The Science</h2>
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-8 text-gray-700 space-y-4">
            <p>
              The <strong>Phase Response Curve (PRC)</strong> describes how light exposure at
              different times of day shifts your circadian clock. Light seen near your{' '}
              <strong>Core Body Temperature minimum (CBTmin)</strong> — which typically occurs
              1-2 hours before your habitual wake time — has the strongest effect.
            </p>
            <p>
              <strong>Eastward travel</strong> (advancing your clock): Seek light in the morning
              hours after your destination&apos;s sunrise. Avoid light in the evening.
            </p>
            <p>
              <strong>Westward travel</strong> (delaying your clock): Seek evening light.
              Avoid early morning light.
            </p>
            <p>
              SleepShift calculates your personal CBTmin and generates optimally-timed light
              exposure windows using NOAA solar calculations to determine local sunrise/sunset times.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-teal-600 to-blue-600">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Arrive Refreshed?</h2>
          <p className="text-teal-100 mb-8">
            Create your free account and start your first jet lag plan in minutes.
          </p>
          <Link
            href="/login"
            className="bg-white text-teal-700 px-8 py-3 rounded-full text-lg font-semibold hover:bg-teal-50 transition-colors shadow-lg inline-block"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
