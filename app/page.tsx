import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import StatisticsSection from '@/components/statistics-section';
import ImageGallery from '@/components/image-gallery';
import TimelineSection from '@/components/timeline-section';
import ImpactSection from '@/components/impact-section';
import HumanStories from '@/components/human-stories';
import TransparencySection from '@/components/transparency-section';
import DonationSection from '@/components/donation-section';

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <HeroSection />
        <StatisticsSection />
        <ImageGallery />
        <TimelineSection />
        <ImpactSection />
        <HumanStories />
        <TransparencySection />
        <DonationSection />
      </main>
      <Footer />
    </>
  );
}
