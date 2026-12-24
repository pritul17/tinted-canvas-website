import { index, route } from '@react-router/dev/routes'

// URL -> page file (like Spring controller mappings).
// Inner pages (Shop, Product, Studio, Story, Contact) come next, in the same design.
export default [
  index('routes/Home.jsx'),
  route('shop', 'routes/Shop.jsx'),
  // One page per piece (/shop/jagannath): own title and WhatsApp share preview. Old /shop?p= links still work.
  route('shop/:slug', 'routes/Shop.jsx', { id: 'piece' }),
  route('privacy', 'routes/Privacy.jsx'),
  route('terms', 'routes/Terms.jsx'),
  route('*', 'routes/NotFound.jsx'),
]
