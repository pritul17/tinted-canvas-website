import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductPage from './pages/ProductPage'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { products, categories } from './data/products'

// Like a Spring controller mapping: URL -> page component.
export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      {
        path: 'products/category/:category',
        element: <Products />,
        getStaticPaths: () => categories.map((c) => `products/category/${c.slug}`),
      },
      {
        path: 'products/:slug',
        element: <ProductPage />,
        getStaticPaths: () => products.map((p) => `products/${p.slug}`),
      },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
