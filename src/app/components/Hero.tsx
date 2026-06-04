import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="tracking-tight text-white">
                Элегантность встречает
                <br />
                функциональность
              </h1>
              <p className="text-gray-400 max-w-lg">
                Откройте для себя идеальное сочетание вневременного дизайна и современного мастерства.
                ГРенимаер предлагает вам премиальную одежду и сумки, которые дополнят ваш образ жизни.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => scrollToSection('products')}
                className="bg-red-600 text-white px-8 py-3 hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                Смотреть коллекцию
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="border border-red-600 text-red-600 px-8 py-3 hover:bg-red-600 hover:text-white transition-colors"
              >
                Узнать больше
              </button>
            </div>
          </div>

          {/* Hero Placeholder */}
          <div className="relative">
            <div className="aspect-square overflow-hidden bg-zinc-900 border-2 border-red-600 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="text-6xl font-bold mb-4 text-red-600/20">ГР</div>
                <p className="text-sm">Коллекция</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}