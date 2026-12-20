// Pieces shown on the Shop page. Every piece is made to order; prices are shared on enquiry.
// To add a piece: put a cut-out (transparent webp) in public/media/obj/ or a photo in public/media/hp/,
// then add an entry below.
//   kind: 'cut'    = cut-out object floating on a colour field
//         'canvas' = flat painting shown with a shadow
//         'photo'  = normal photo filling the card
//   type: the value pre-selected in the enquiry form
//   place: where 'Try at your home' puts it: 'wall' or 'floor' (leave out if the photo is not a clean cut-out)
//   tryImg: optional image used only by 'Try at your home' (e.g. a round top-down crop for rangoli)

export const categories = [
  { slug: 'mirror', name: 'Mirror art', type: 'Mirror art', tint: '#efe9f8' },
  { slug: 'rangoli', name: 'Rangoli', type: 'Rangoli', tint: '#fbe6e2' },
  { slug: 'spiritual', name: 'Spiritual art', type: 'Spiritual art', tint: '#f7eedb' },
  { slug: 'painting', name: 'Paintings', type: 'Painting', tint: '#e2efe8' },
]

export const products = [
  { slug: 'jagannath', place: 'wall', name: 'Jagannath', category: 'spiritual', badge: 'Signature', kind: 'cut', img: '/media/obj/jagannath.webp',
    detail: 'Lippan mirror art · wall piece', desc: 'Lord Jagannath in clay relief with hundreds of hand-set mirrors and gold detailing.' },
  { slug: 'shrinathji', place: 'wall', name: 'Shrinathji', category: 'spiritual', kind: 'cut', img: '/media/obj/shrinathji.webp',
    detail: 'Kundan & gold · framed', desc: 'Shrinathji in kundan, pearls and gold work, finished in an ornate frame.' },
  { slug: 'ganesha-hexagon', name: 'Ganesha hexagon', category: 'spiritual', kind: 'photo', img: '/media/hp/ganesha.webp',
    detail: 'Mirror work · wall piece', desc: 'A bright hexagon wall piece with Ganesha in relief, framed with mirrors.' },
  { slug: 'oval-lotus', place: 'wall', name: 'Oval lotus', category: 'mirror', kind: 'cut', img: '/media/obj/oval_lotus.webp',
    detail: 'Lippan · mirror work', desc: 'Pink lotus vines on a deep night-blue oval, edged in gold with mirror accents.' },
  { slug: 'lotus-mirror', place: 'wall', name: 'Lotus mirror', category: 'mirror', kind: 'cut', img: '/media/obj/mirror.webp',
    detail: 'Hand-painted decor mirror', desc: 'A round mirror framed with a ring of hand-painted lotus petals and gold outlines.' },
  { slug: 'sun-mandala', name: 'Sun mandala', category: 'mirror', kind: 'photo', img: '/media/hp/sun_mandala.webp',
    detail: 'Clay relief & mirrors', desc: 'A sun-and-lotus mandala in clay relief, mirror work and bold festive colour.' },
  { slug: 'lotus-diya-platform', place: 'floor', tryImg: '/media/obj/lotus_platform.webp', name: 'Lotus diya platform', category: 'rangoli', badge: 'Bestseller', kind: 'photo', img: '/media/hp/lotus_platform.webp',
    detail: 'Reusable rangoli · festive', desc: 'A lotus-shaped rangoli platform with pearl dots and a diya at its heart. Use it every festival.' },
  { slug: 'pearl-diya-platform', place: 'floor', tryImg: '/media/obj/red_platform.webp', name: 'Pearl diya platform', category: 'rangoli', kind: 'photo', img: '/media/hp/red_platform.webp',
    detail: 'Reusable rangoli · festive', desc: 'Rings of pearls around a central diya on a deep red petal base.' },
  { slug: 'campfire-meadow', place: 'wall', name: 'Campfire meadow', category: 'painting', badge: 'New', kind: 'cut', img: '/media/obj/van_oval.webp',
    detail: 'Acrylic on oval board', desc: 'A camper van, a campfire and snowy peaks under a night sky, on an oval board.' },
  { slug: 'sunflower-field', place: 'wall', name: 'Sunflower field', category: 'painting', kind: 'canvas', img: '/media/obj/sunflower.webp',
    detail: 'Textured painting · canvas', desc: 'Raised, sculpted sunflowers glowing against a sunset sky.' },
  { slug: 'palm-at-dusk', place: 'wall', name: 'Palm at dusk', category: 'painting', kind: 'canvas', img: '/media/obj/palm.webp',
    detail: 'Acrylic · canvas', desc: 'Swaying palms over a turquoise shore, painted in soft acrylic.' },
]
