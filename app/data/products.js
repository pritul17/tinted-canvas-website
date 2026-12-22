// Pieces shown on the Shop page. Every piece is made to order; prices are shared on enquiry.
// To add a piece: put the photo in public/media/art/ (and an optional cut-out for Try at home in
// public/media/cut/), then add an entry below. imgs = extra photos shown in the pop-up.
//   kind: 'cut'    = cut-out object floating on a colour field
//         'canvas' = flat painting shown with a shadow
//         'photo'  = normal photo filling the card
//   type: the value pre-selected in the enquiry form
//   place: where 'Try at your home' puts it: 'wall' or 'floor' (leave out if the photo is not a clean cut-out)
//   tryImg: optional image used only by 'Try at your home' (e.g. a round top-down crop for rangoli)

export const categories = [
  { slug: 'mirror', name: 'Mirror & Lippan art', type: 'Mirror art', tint: '#F4ECDB' },
  { slug: 'spiritual', name: 'Spiritual art', type: 'Spiritual art', tint: '#F4ECDB' },
  { slug: 'painting', name: 'Paintings', type: 'Painting', tint: '#F4ECDB' },
]

const art = (n) => `/media/art/${n}.webp`
const cut = (n) => `/media/cut/${n}.webp`

export const products = [
  { slug: 'jagannath', name: 'Jagannath', category: 'spiritual', badge: 'Signature', kind: 'photo', img: art('jagannath'), place: 'wall', tryImg: cut('jagannath'),
    detail: 'Lippan mirror art · wall piece', desc: 'Lord Jagannath in clay relief on a lotus-petal base, set by hand with mirrors, kundan stones, pearls and gold detailing.' },
  { slug: 'shrinathji', name: 'Shrinathji', category: 'spiritual', badge: 'Bestseller', kind: 'photo', img: art('shrinathji'), imgs: [art('shrinathji-2')], place: 'wall', tryImg: cut('shrinathji'),
    detail: 'Kundan, pearls & gold · large panel', desc: 'Shrinathji under a gold-work arch, dressed in kundan, pearls and stones, with painted lotuses and a hand-set mirror border.' },
  { slug: 'radha-krishna', name: 'Radha Krishna', category: 'spiritual', badge: 'New', kind: 'photo', img: art('radha-krishna'), imgs: [art('radha-krishna-2')], place: 'wall', tryImg: cut('radha-krishna'),
    detail: 'Acrylic on canvas · embellished', desc: 'Radha and Krishna in a palace jharokha above a lotus pond, with swans and cows, painted in acrylic and finished with metal flower embellishments.' },
  { slug: 'lakshmi-charan', name: 'Lakshmi charan', category: 'mirror', kind: 'photo', img: art('lakshmi-charan'), place: 'wall', tryImg: cut('lakshmi-charan'),
    detail: 'Lippan art · round wall piece', desc: 'Goddess Lakshmi’s footsteps at the heart of a sun of mirror petals, ringed with pink lotuses on a deep purple base.' },
  { slug: 'lotus-mirror', name: 'Lotus mirror', category: 'mirror', kind: 'photo', img: art('lotus-mirror'), place: 'wall', tryImg: cut('lotus-mirror'),
    detail: 'Hand-decorated wall mirror', desc: 'A round mirror framed with raised lotus petals in pink and orange, tiny clay flowers, mirror chips and gold outlines.' },
  { slug: 'ganesha-hexagon', name: 'Ganesha hexagon', category: 'mirror', kind: 'photo', img: art('ganesha'), place: 'wall', tryImg: cut('ganesha'),
    detail: 'Lippan art · small wall piece', desc: 'A bright hexagon with Ganesha in raised clay at its centre, framed with diamond and round mirrors.' },
  { slug: 'campfire-meadow', name: 'Campfire meadow', category: 'painting', kind: 'photo', img: art('campfire'),
    detail: 'Acrylic on oval board', desc: 'A camper van, a campfire and snowy peaks under a starry evening sky, with wildflowers in the meadow.' },
  { slug: 'palm-beach', name: 'Palm beach', category: 'painting', kind: 'photo', img: art('palm'), place: 'wall', tryImg: cut('palm'),
    detail: 'Acrylic on mini canvas', desc: 'Swaying palms framing a turquoise shore under soft clouds, on a small stretched canvas.' },
  { slug: 'sunset-bookmark', name: 'Sunset bookmark', category: 'painting', kind: 'photo', img: art('bookmark'),
    detail: 'Hand-painted bookmark', desc: 'A starry sunset sky over the hills with birds in flight, hand-painted with a shimmer finish. A small gift for readers.' },
]
