import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { allProducts } from '../data/products';
import { productImageMap } from '../data/productImages';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProductGrid() {
  const featuredProducts = allProducts.slice(0, 3);

  return (
    <section id="products" className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="mb-4 text-white">Наши коллекции</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Изучите нашу тщательно подобранную коллекцию одежды и сумок, созданных для любого случая.
            Каждое изделие изготовлено с вниманием к деталям и из премиальных материалов.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => {
            const imgData = productImageMap[product.id];
            return (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group bg-black border-2 border-zinc-800 overflow-hidden hover:border-red-600 transition-all duration-300 shadow-lg hover:shadow-red-600/20 block"
              >
                <div
                  className="aspect-square overflow-hidden flex items-center justify-center"
                  style={{ backgroundColor: imgData?.bgColor ?? '#1a1a1a' }}
                >
                  {imgData ? (
                    <ImageWithFallback
                      src={imgData.cover}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2 text-red-600/40">ГР</div>
                      <p className="text-xs text-gray-500">{product.name}</p>
                    </div>
                  )}
                </div>
                <div className="p-6 border-t-2 border-zinc-800">
                  <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                  <h3 className="mb-2 text-white">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-red-600">{product.price}</span>
                    <span className="text-sm flex items-center gap-1 group-hover:gap-2 transition-all text-gray-400 group-hover:text-red-600">
                      Подробнее
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/products">
            <button className="border-2 border-red-600 text-red-600 px-8 py-3 hover:bg-red-600 hover:text-white transition-colors">
              Смотреть все товары
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
