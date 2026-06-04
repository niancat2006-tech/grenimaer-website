import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

export function Cart() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <section className="pt-24 pb-20 bg-zinc-900 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="mb-4 text-white">Корзина пуста</h2>
            <p className="text-gray-400 mb-8">Добавьте товары в корзину, чтобы продолжить покупки</p>
            <Link to="/products">
              <button className="bg-red-600 text-white px-8 py-3 hover:bg-red-700 transition-colors">
                Перейти к каталогу
              </button>
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-24 pb-20 bg-zinc-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-8 text-white">Корзина</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-black border-2 border-zinc-800 p-6 flex gap-6"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-zinc-900 flex items-center justify-center flex-shrink-0">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600/30">ГР</div>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="flex-grow">
                    <Link to={`/product/${item.id}`} className="hover:text-red-600 transition-colors">
                      <h3 className="text-white mb-1">{item.name}</h3>
                    </Link>
                    <p className="text-gray-500 text-sm mb-3">{item.category}</p>
                    <p className="text-red-600">{item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-3 border border-zinc-800">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 text-white hover:bg-zinc-800 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-white w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 text-white hover:bg-zinc-800 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-black border-2 border-zinc-800 p-6 sticky top-24">
                <h3 className="text-white mb-6">Итого</h3>

                <div className="space-y-3 mb-6 pb-6 border-b border-zinc-800">
                  <div className="flex justify-between text-gray-400">
                    <span>Товары ({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
                    <span>{getTotalPrice()} ₽</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Доставка</span>
                    <span>Бесплатно</span>
                  </div>
                </div>

                <div className="flex justify-between mb-6">
                  <span className="text-white">Всего</span>
                  <span className="text-red-600 text-xl">{getTotalPrice()} ₽</span>
                </div>

                <button className="w-full bg-red-600 text-white px-8 py-3 hover:bg-red-700 transition-colors mb-4">
                  Оформить заказ
                </button>

                <Link to="/products">
                  <button className="w-full border-2 border-red-600 text-red-600 px-8 py-3 hover:bg-red-600 hover:text-white transition-colors">
                    Продолжить покупки
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
