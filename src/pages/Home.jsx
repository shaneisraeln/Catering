import { useEffect, useRef } from 'react';
import HeroSection from '../components/HeroSection';
import Philosophy from '../components/Philosophy';
import Services from '../components/Services';
import MenuHighlights from '../components/MenuHighlights';
import ExecutionExcellence from '../components/ExecutionExcellence';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        parallaxRef.current.style.transform = `translate3d(0, ${scrolled * 0.5}px, 0)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative">
      <div className="parallax-container">
        <div ref={parallaxRef}>
          <HeroSection />
        </div>
      </div>
      
      <div className="relative z-10">
        <Philosophy />
        <Services />
        <MenuHighlights />
        <ExecutionExcellence />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
