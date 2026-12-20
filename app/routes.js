import { index, route } from '@react-router/dev/routes'

// URL -> page file (like Spring controller mappings).
// Inner pages (Shop, Product, Studio, Story, Contact) come next, in the same design.
export default [
  index('routes/Home.jsx'),
  route('shop', 'routes/Shop.jsx'),
  route('work', 'routes/Work.jsx'),
  route('*', 'routes/NotFound.jsx'),
]
