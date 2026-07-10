import { Metadata } from 'next';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import UpdateCards from '@/components/update-cards';
import { motion } from 'framer-motion';

export const metadata: Metadata = {
  title: 'Updates - Venezuela Earthquake Relief',
  description: 'Latest news, field reports, and real-time updates from relief operations.',
};

export default function UpdatesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="pt-24 md:pt-40 pb-10 md:pb-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black mb-4 md:mb-6">
                Relief Updates
              </h1>
              <p className="text-base md:text-2xl text-gray-600 leading-relaxed">
                Stay informed with real-time reports from our field operations, medical teams, and
                coordination centers across affected regions.
              </p>
            </div>
          </div>
        </section>

        {/* Updates Grid */}
        <section className="py-12 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filters */}
            <div className="mb-12 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex gap-3 flex-wrap">
                <button className="px-6 py-2 bg-red-accent text-white rounded-lg hover:bg-red-600 transition-colors font-semibold">
                  All Updates
                </button>
                <button className="px-6 py-2 bg-gray-100 text-black rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                  Medical
                </button>
                <button className="px-6 py-2 bg-gray-100 text-black rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                  Shelter
                </button>
                <button className="px-6 py-2 bg-gray-100 text-black rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                  Recovery
                </button>
              </div>
            </div>

            {/* Cards */}
            <UpdateCards />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Help us continue this vital work
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Every donation supports the operations you see reported here. Your support enables us
              to maintain relief infrastructure and coordination.
            </p>
            <a
              href="/#donate"
              className="inline-block px-8 py-4 bg-red-accent text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-lg"
            >
              Donate Now
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
