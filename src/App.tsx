import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Menu from './components/Menu';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Location from './components/Location';
import Footer from './components/Footer';
import StickyElements from './components/StickyElements';

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Menu />
        <Features />
        <Testimonials />
        <Booking />
        <Location />
      </main>
      <Footer />
      <StickyElements />
    </div>
  );
}
