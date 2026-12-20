import { index, route } from '@react-router/dev/routes'

// URL -> page file (like Spring controller mappings).
export default [
  index('routes/Home.jsx'),
  route('products', 'routes/Products.jsx', { id: 'products' }),
  route('products/category/:category', 'routes/Products.jsx', { id: 'products-category' }),
  route('products/:slug', 'routes/ProductPage.jsx'),
  route('about', 'routes/About.jsx'),
  route('contact', 'routes/Contact.jsx'),
  route('*', 'routes/NotFound.jsx'),
]
