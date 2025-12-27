import { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';

const MenuHighlights = () => {
  const [activeCategory, setActiveCategory] = useState('appetizers');

  const menuItems = {
    appetizers: [
      {
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls with black truffle and mozzarella, served with a roasted garlic aioli.',
        price: '18',
        isPopular: true
      },
      {
        name: 'Beef Carpaccio',
        description: 'Thinly sliced raw beef with arugula, parmesan, truffle oil, and capers.',
        price: '24',
        isPopular: false
      },
      {
        name: 'Scallop Ceviche',
        description: 'Fresh scallops cured in citrus with avocado, cucumber, and jalapeño.',
        price: '22',
        isPopular: true
      }
    ],
    mainCourses: [
      {
        name: 'Filet Mignon',
        description: '8oz grass-fed beef tenderloin with truffle mashed potatoes and seasonal vegetables.',
        price: '48',
        isPopular: true
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Wild-caught salmon with lemon beurre blanc, asparagus, and herbed quinoa.',
        price: '38',
        isPopular: false
      },
      {
        name: 'Mushroom Risotto',
        description: 'Arborio rice with wild mushrooms, white wine, parmesan, and truffle oil.',
        price: '32',
        isPopular: true
      }
    ],
    desserts: [
      {
        name: 'Chocolate Soufflé',
        description: 'Warm chocolate soufflé with vanilla bean ice cream and raspberry coulis.',
        price: '16',
        isPopular: true
      },
      {
        name: 'Crème Brûlée',
        description: 'Classic vanilla bean custard with caramelized sugar and fresh berries.',
        price: '14',
        isPopular: false
      },
      {
        name: 'Seasonal Fruit Tart',
        description: 'Butter pastry with pastry cream and fresh seasonal fruits.',
        price: '15',
        isPopular: true
      }
    ]
  };

  return (
    <section className="py-24 bg-background-light dark:bg-background-dark overflow-hidden" id="menu">
      <div className="container mx-auto px-6 md:px-10 max-w-[1280px] flex flex-col md:flex-row gap-12 items-start">
        <div className="md:w-1/3">
          <h2 className="text-4xl font-bold text-[#181112] dark:text-white mb-6">Menu Highlights</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Our chefs curate seasonal menus that highlight the best ingredients of the moment. 
            Explore our current favorites or request a custom creation.
          </p>
          
          <div className="flex flex-wrap gap-3 mb-8">
            {['Appetizers', 'Main Courses', 'Desserts'].map((category) => {
              const categoryKey = category.toLowerCase().replace(' ', '');
              return (
                <button
                  key={categoryKey}
                  onClick={() => setActiveCategory(categoryKey)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === categoryKey
                      ? 'bg-primary text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          
          <button className="group flex items-center gap-2 text-primary font-semibold hover:text-red-700 transition-colors">
            View Full Menu
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="md:w-2/3 w-full">
          <div className="grid grid-cols-1 gap-6">
            {menuItems[activeCategory].map((item, index) => (
              <div 
                key={`${activeCategory}-${index}`}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-[#181112] dark:text-white flex items-center gap-2">
                      {item.name}
                      {item.isPopular && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          Popular
                        </span>
                      )}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">{item.description}</p>
                  </div>
                  <span className="text-lg font-bold text-primary whitespace-nowrap ml-4">
                    ${item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
