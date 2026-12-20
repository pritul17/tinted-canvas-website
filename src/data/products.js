// All products live here. To add a product:
//   1. Put its photos in /photos (e.g. photos/lotus-diya-platform-1.jpg)
//   2. Add an entry below, using the photo file names (without extension, lowercase, dashes)
//
// Categories and products below are PLACEHOLDERS based on her Instagram,
// to be replaced with Radhika's real list, prices and photos.

export const categories = [
  { slug: 'festive-decor', name: 'Festive Décor', blurb: 'Hand-painted diya platforms and tealight holders.' },
  { slug: 'paintings', name: 'Paintings', blurb: 'Canvas paintings for spaces that deserve a story.' },
  { slug: 'spiritual-art', name: 'Spiritual Art', blurb: 'Devotional pieces for your home mandir.' },
]

export const products = [
  {
    slug: 'lotus-diya-platform',
    name: 'Lotus Diya Platform',
    category: 'festive-decor',
    price: 0, // rupees, whole number
    size: 'TODO',
    description: 'Placeholder description.',
    images: [], // e.g. ['lotus-diya-platform-1', 'lotus-diya-platform-2']
    featured: true,
    inStock: true,
  },
  {
    slug: 'mirror-tealight-set',
    name: 'Mirror Tealight Holder Set',
    category: 'festive-decor',
    price: 0,
    size: 'TODO',
    description: 'Placeholder description.',
    images: [],
    featured: true,
    inStock: true,
  },
  {
    slug: 'scenery-canvas',
    name: 'Scenery Canvas',
    category: 'paintings',
    price: 0,
    size: 'TODO',
    description: 'Placeholder description.',
    images: [],
    featured: false,
    inStock: true,
  },
]

export const getProduct = (slug) => products.find((p) => p.slug === slug)
export const getCategory = (slug) => categories.find((c) => c.slug === slug)
export const formatPrice = (rupees) =>
  rupees ? '₹' + rupees.toLocaleString('en-IN') : 'Price on request'
