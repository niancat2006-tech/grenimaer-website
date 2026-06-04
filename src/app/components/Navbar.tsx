import { Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useCart } from '../context/CartContext';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId: string) => {
    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-white">
            <img src={`${import.meta.env.BASE_URL}assets/logo.png`} alt="ГР" className="w-12 h-12" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-white">
            <button
              onClick={() => handleNavClick('home')}
              className="hover:text-red-600 transition-colors"
            >
              Главная
            </button>
            <button
              onClick={() => handleNavClick('products')}
              className="hover:text-red-600 transition-colors"
            >
              Продукция
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="hover:text-red-600 transition-colors"
            >
              О нас
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="hover:text-red-600 transition-colors"
            >
              Контакты
            </button>
            <Link to="/cart" className="relative hover:text-red-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Right Section */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative text-white hover:text-red-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              className="text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4 text-white">
            <button
              onClick={() => handleNavClick('home')}
              className="hover:text-red-600 transition-colors text-left"
            >
              Главная
            </button>
            <button
              onClick={() => handleNavClick('products')}
              className="hover:text-red-600 transition-colors text-left"
            >
              Продукция
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="hover:text-red-600 transition-colors text-left"
            >
              О нас
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="hover:text-red-600 transition-colors text-left"
            >
              Контакты
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}