import { Metadata } from 'next';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import ContactCard from '@/components/contact-card';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact - Venezuela Earthquake Relief',
  description: 'Get in touch with our team. We&apos;re here to help and answer any questions about our relief efforts.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="pt-24 md:pt-40 pb-10 md:pb-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black mb-4 md:mb-6">
                Contact Our Team
              </h1>
              <p className="text-base md:text-2xl text-gray-600 leading-relaxed">
                Have questions about our work? Want to get involved? Reach out to any member of our
                team. We&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Team Cards */}
        <section className="py-12 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ContactCard />
          </div>
        </section>

        {/* Additional Contact Info */}
        <section className="py-12 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
              {/* Main Contact */}
              <div>
                <h2 className="text-2xl font-bold text-black mb-8">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Mail size={24} className="text-red-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-black mb-1">Email</h3>
                      <a
                        href="mailto:Esequera59@gmail.com"
                        className="text-gray-600 hover:text-red-accent transition-colors"
                      >
                        Esequera59@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <MapPin size={24} className="text-red-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-black mb-1">Location</h3>
                      <p className="text-gray-600">Venezuela, South America</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Globe size={24} className="text-red-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-black mb-1">Website</h3>
                      <a
                        href="#"
                        className="text-gray-600 hover:text-red-accent transition-colors"
                      >
                        www.earthquake-relief.org
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="text-2xl font-bold text-black mb-8">Frequently Asked</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-black mb-2">How are funds used?</h3>
                    <p className="text-gray-600 text-sm">
                      100% of donations go directly to relief. See our detailed financial reports
                      and blockchain tracking for complete transparency.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-black mb-2">Can I volunteer?</h3>
                    <p className="text-gray-600 text-sm">
                      Yes! Email us at Esequera59@gmail.com to learn about current
                      opportunities.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-black mb-2">What about tax deduction?</h3>
                    <p className="text-gray-600 text-sm">
                      We&apos;re registered as an international relief organization. Check your local
                      tax regulations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Ready to make a difference?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Your support can transform lives. Whether through donations, volunteering, or simply
              spreading awareness, every action counts.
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
