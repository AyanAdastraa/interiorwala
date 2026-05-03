export const dynamic = 'force-dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import StatsSection from '@/components/home/StatsSection';
import Projects from '@/components/home/Projects';
import Process from '@/components/home/Process';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <Projects />
        <Process />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
