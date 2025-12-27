import { FaLeaf, FaPalette } from 'react-icons/fa';

const Philosophy = () => {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark" id="philosophy">
      <div className="container mx-auto px-6 md:px-10 max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
              <div 
                className="w-full h-full bg-cover bg-center" 
                style={{
                  backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuCjyv_da4bTtOlPco0lSJ5QfTypdEMqA8-K6yIaJ_elAi0ZXQzBN5HJ7wFoBTR1BUd7nzqejQGA0Pf9jZMQYBYPRmpQJUV6mnqE_3WU_nzHJhnw0lH_b39SDHXlLbPQjgmXM8z1H0CEFU6nA9kt2Ftx4A_52cUiEoiZXHaf8i9QzCOelKxVGFyymhw_0BQj7DSnoV-feLSDY-y5WTxZX9lOHmkaqM9LpMubmfQcq3oA9wadK6cv7NFnZri3I_s1XkhjYRKZt_CCclE)'
                }}
              ></div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-primary/20 rounded-2xl z-0 hidden lg:block"></div>
          </div>
          
          <div className="order-1 lg:order-2 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-primary font-medium tracking-widest uppercase text-sm">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-[#181112] dark:text-white leading-tight">
                Food is more than sustenance; it is an experience.
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                We combine seasonal ingredients with timeless recipes to create culinary art that elevates every gathering. From the first bite to the last crumb, we orchestrate a rhythm of flavors designed to linger in memory.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="flex items-start gap-4">
                <FaLeaf className="text-primary text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-[#181112] dark:text-white">Sustainable Sourcing</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Local farms, ethical practices.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <FaPalette className="text-primary text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-[#181112] dark:text-white">Artful Presentation</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Visuals that match the taste.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
