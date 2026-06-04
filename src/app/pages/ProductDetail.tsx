import { useParams, Link } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { allProducts } from '../data/products';
import { productImageMap } from '../data/productImages';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = allProducts.find((p) => p.id === Number(id));
  const imgData = product ? productImageMap[product.id] : undefined;

  if (!product) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <div className="pt-24 pb-20 text-center">
          <h1 className="text-white mb-4">Товар не найден</h1>
          <Link to="/products" className="text-red-600 hover:underline">
            Вернуться к каталогу
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const hasMultipleImages = imgData && imgData.gallery.length > 1;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-24 pb-20 bg-zinc-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-red-600 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Вернуться к каталогу
          </Link>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Product Image Section */}
            <div className="space-y-4">
              {/* Main image */}
              <div
                className="aspect-square overflow-hidden border-2 border-zinc-800 flex items-center justify-center"
                style={{ backgroundColor: imgData?.bgColor ?? '#1a1a1a' }}
              >
                {imgData ? (
                  <ImageWithFallback
                    src={imgData.gallery[selectedImage]}
                    alt={`${product.name} — фото ${selectedImage + 1}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <div className="text-6xl font-bold mb-4 text-red-600/30">ГР</div>
                    <p className="text-sm text-gray-600">Изображение товара</p>
                  </div>
                )}
              </div>

              {/* Thumbnail gallery (shown only if multiple images) */}
              {hasMultipleImages && (
                <div className="grid grid-cols-3 gap-3">
                  {imgData.gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square overflow-hidden border-2 transition-all duration-200 ${
                        selectedImage === index
                          ? 'border-red-600 shadow-red-600/30 shadow-md'
                          : 'border-zinc-800 hover:border-zinc-600'
                      }`}
                      style={{ backgroundColor: imgData.bgColor }}
                    >
                      <ImageWithFallback
                        src={img}
                        alt={`${product.name} — фото ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-gray-500 mb-2">{product.category}</p>
                <h1 className="mb-4 text-white">{product.name}</h1>
                <p className="text-3xl text-red-600 mb-6">{product.price}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white">Описание</h3>
                <p className="text-gray-400 leading-relaxed">{product.description}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white">Особенности</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-400">
                      <Check className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-red-600 text-white px-8 py-4 hover:bg-red-700 transition-colors flex items-center justify-center gap-2 mt-8"
              >
                <ShoppingCart className="w-5 h-5" />
                {addedToCart ? 'Добавлено в корзину!' : 'Добавить в корзину'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
