import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-[#f4f0f1] dark:border-[#3a2e30]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-primary size-8 flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">restaurant_menu</span>
          </div>
          <h2 className="text-[#181112] dark:text-white text-xl font-bold tracking-tight">Venus Catering</h2>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <Link to="#menu" className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors text-sm font-medium">Menu</Link>
          <Link to="#events" className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors text-sm font-medium">Events</Link>
          <Link to="#philosophy" className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors text-sm font-medium">About</Link>
          <Link to="#contact" className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors text-sm font-medium">Contact</Link>
          
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <FiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-700" />
            )}
          </button>
          
          <button className="bg-primary hover:bg-red-700 text-white text-sm font-bold py-2.5 px-6 rounded-lg transition-transform hover:scale-105 shadow-md shadow-primary/20">
            Book a Tasting
          </button>
        </div>
        
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <FiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-700" />
            )}
          </button>
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#181112] dark:text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-t border-[#f4f0f1] dark:border-[#3a2e30] py-2 px-6">
          <div className="flex flex-col space-y-3 py-2">
            <Link 
              to="#menu" 
              className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors py-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Menu
            </Link>
            <Link 
              to="#events" 
              className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors py-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Events
            </Link>
            <Link 
              to="#philosophy" 
              className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors py-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="#contact" 
              className="text-[#181112] dark:text-gray-200 hover:text-primary transition-colors py-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <button className="w-full bg-primary hover:bg-red-700 text-white text-sm font-bold py-2.5 px-6 rounded-lg transition-transform hover:scale-105 shadow-md shadow-primary/20 mt-2">
              Book a Tasting
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
