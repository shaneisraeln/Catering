import { useState, useEffect } from 'react';
import { FaArrowDown } from 'react-icons/fa';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat bg-fixed scale-105" 
          style={{
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url(https://lh3.googleusercontent.com/aida-public/AB6AXuAzeCka_cRb8UlmkzUmLV70nwVxiTN-5mDh4Tjn1BnD9UyyGsaTcBUyZAkEHqLmErw7U02x1ARhveWKqy7DWfhYW5YzUFRkmNqVQPgZTGinbKbZqFGXJSUtqdvUpq9bu7vE03n3vhHfTA6oL_HGS6PeG-iboXUtDbQ-X5iXHmx0GLKgO4qL2qCFTdMJKhsYMoYMBXjCIg14iHNtL0jtioe66_ppezNRL562IR5bkei8oQlrYQ7lFnabvfBrZD6YXVvFdNT29nakG54)'
          }}
        ></div>
      </div>
      
      {/* Content */}
      <div className={`relative z-10 container mx-auto px-6 text-center transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex flex-col items-center gap-6 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold uppercase tracking-widest mb-2 animate-enter" style={{ animationDelay: '0.2s' }}>
            Est. 2014
          </span>
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-[-0.02em] drop-shadow-lg animate-enter" style={{ animationDelay: '0.4s' }}>
            We bring culinary artistry to your event
          </h1>
          <p className="text-lg md:text-xl font-normal opacity-90 max-w-2xl mx-auto leading-relaxed animate-enter" style={{ animationDelay: '0.6s' }}>
            Experience the Venus Standard. Where flavor meets design in a symphony of taste.
          </p>
          <div className="mt-8 animate-enter" style={{ animationDelay: '0.8s' }}>
            <button className="bg-primary hover:bg-red-700 text-white text-base font-bold h-14 px-10 rounded-lg shadow-xl shadow-black/20 transition-all hover:-translate-y-1">
              Begin Your Journey
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 animate-bounce">
        <FaArrowDown className="text-2xl" />
      </div>
    </section>
  );
};

export default HeroSection;
