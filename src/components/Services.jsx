import { FaHeart, FaGlassCheers, FaBuilding, FaUtensils } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Weddings",
      description: "Memories made in flavor. Bespoke menus tailored for your special day with elegance and grace.",
      icon: <FaHeart className="text-4xl" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoSHGzM-9MniydL1kZ7ZNU85nEgFNs4xYxdakP2E9ajdZRWSoJX2jhRFnQozWQxg8X4A9waW1zqC4_50dxe9584DOSf09TQ56N_8EMpM2qjW1heLbPqtBFR7-uGBBRb0wUrr81p8KOhsWxXduSOH5MbT7jYoFcfaiaAoNioKqofl9uihEvpCEpKFD79UChnuJJJmG_oowjYk0DTHA0-ptH32YPWjPpbh-sDq1pRWm7PNF88hZqgD7brxdJPXBrEz3p3NRDWb6Ovz0"
    },
    {
      id: 2,
      title: "Corporate Events",
      description: "Impress your colleagues and clients with our professional catering services that make every corporate event memorable.",
      icon: <FaBuilding className="text-4xl" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhcgNN0ekAWgH8tCloAp87lKgMmsFqQ1TlZyRQn43v6F9Ju45juPEL3HQdbG066xOag3W9cgzXEWS6Z7hM0UnCl9SH0seSOV4FaHFkom2ouHMxlTs7yiQECKxiMV5z39p1mpkiaWgzgCNfJE4KGrvTlSSNi6zHt527DlwMWKXu6n-D25Vfn6hNhX0kK9CBgRbaPgH9C_P9LwAvgIWdqY0jQabnuqm5tTZaQEBFja0cKC2yYqtYlIWpUblrAqKMdFhbmwAPnpqICx0"
    },
    {
      id: 3,
      title: "Private Dining",
      description: "Intimate gatherings deserve exceptional food. Let us create a personalized dining experience in the comfort of your home.",
      icon: <FaUtensils className="text-4xl" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzeCka_cRb8UlmkzUmLV70nwVxiTN-5mDh4Tjn1BnD9UyyGsaTcBUyZAkEHqLmErw7U02x1ARhveWKqy7DWfhYW5YzUFRkmNqVQPgZTGinbKbZqFGXJSUtqdvUpq9bu7vE03n3vhHfTA6oL_HGS6PeG-iboXUtDbQ-X5iXHmx0GLKgO4qL2qCFTdMJKhsYMoYMBXjCIg14iHNtL0jtioe66_ppezNRL562IR5bkei8oQlrYQ7lFnabvfBrZD6YXVvFdNT29nakG54"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#1a0c0e]" id="events">
      <div className="container mx-auto px-6 md:px-10 max-w-[1280px]">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#181112] dark:text-white">Curated Experiences</h2>
          <p className="text-gray-600 dark:text-gray-400">Whatever the occasion, we provide a backdrop of exquisite taste.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={service.id} className="group relative overflow-hidden rounded-xl h-[500px] cursor-pointer">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url(${service.image})` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="mb-4 text-white/80">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-200 text-sm font-light mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {service.description}
                </p>
                <span className="text-primary font-bold text-sm uppercase tracking-wider group-hover:text-white transition-colors">
                  Learn More
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
