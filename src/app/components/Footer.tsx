import { Send, Mail, MapPin } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

// Custom VKontakte icon
const VKIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.785 16.241s.288-.032.436-.193c.136-.148.131-.425.131-.425s-.019-1.297.574-1.487c.584-.187 1.334 1.253 2.128 1.807.602.419 1.06.327 1.06.327l2.127-.03s1.113-.07.585-.956c-.043-.072-.308-.658-1.587-1.86-1.339-1.257-1.16-1.054.453-3.229.982-1.324 1.374-2.132 1.251-2.478-.117-.33-.84-.243-.84-.243l-2.396.015s-.178-.025-.309.056c-.128.079-.211.263-.211.263s-.378 1.02-.882 1.887c-1.063 1.827-1.489 1.924-1.663 1.81-.404-.267-.303-1.073-.303-1.645 0-1.788.267-2.534-.52-2.727-.262-.064-.454-.106-1.123-.113-.858-.009-1.585.003-1.996.207-.274.136-.485.439-.356.456.159.022.52.099.711.363.247.341.238 1.107.238 1.107s.142 2.104-.331 2.365c-.325.179-.77-.186-1.725-1.854-.489-.851-.859-1.793-.859-1.793s-.071-.177-.198-.272c-.154-.115-.37-.152-.37-.152l-2.276.015s-.342.01-.468.161c-.112.134-.009.411-.009.411s1.778 4.222 3.794 6.349c1.85 1.951 3.948 1.823 3.948 1.823h.952z"/>
  </svg>
);

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleCollectionClick = () => {
    if (location.pathname === '/') {
      const element = document.getElementById('products');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById('products');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <footer id="contact" className="bg-black text-white py-16 border-t-2 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/assets/logo.png" alt="ГР" className="w-12 h-12" />
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 text-white">Магазин</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={handleCollectionClick}
                  className="hover:text-red-600 transition-colors text-left"
                >
                  Коллекция
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-white">Контакты</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="mailto:grenimaer@waer.com" className="hover:text-red-600 transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  grenimaer@waer.com
                </a>
              </li>
              <li className="pt-4">
                <p className="mb-3 text-white">наши социальные сети</p>
                <div className="flex gap-4">
                  <a href="https://t.me/AngerDealer" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
                    <Send className="w-5 h-5" />
                  </a>
                  <a href="https://vk.com/jwbdhejak" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
                    <VKIcon />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Address */}
        <div className="border-t border-zinc-800 pt-8 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <MapPin className="w-5 h-5 text-red-600" />
            <p>Адрес единственного бутика: г. Санкт-Петербург, ул. Пушкина, д. 19</p>
          </div>
        </div>
      </div>
    </footer>
  );
}