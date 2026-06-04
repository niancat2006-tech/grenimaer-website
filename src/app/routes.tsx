import { createHashRouter } from 'react-router';
import { Home } from './pages/Home';
import { AllProducts } from './pages/AllProducts';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';

export const router = createHashRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/products',
    Component: AllProducts,
  },
  {
    path: '/product/:id',
    Component: ProductDetail,
  },
  {
    path: '/cart',
    Component: Cart,
  },
]);
