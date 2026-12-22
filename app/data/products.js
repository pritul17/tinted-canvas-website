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
  { slug: 'handicraft', name: 'Handicraft', type: 'Handicraft', tint: '#F4ECDB' },
  { slug: 'art', name: 'Art work', type: 'Art work', tint: '#F4ECDB' },
]

const art = (n) => `/media/art/${n}.webp`
const cut = (n) => `/media/cut/${n}.webp`

export const products = [
  { slug: 'jagannath', name: 'Jagannath', category: 'handicraft', badge: 'Signature', kind: 'photo', img: art('jagannath'), place: 'wall', tryImg: cut('jagannath'),
    detail: 'Lippan mirror art · wall piece', desc: 'Lord Jagannath in clay relief on a lotus-petal base, set by hand with mirrors, kundan stones, pearls and gold detailing.' },
  { slug: 'shrinathji', name: 'Shrinathji', category: 'handicraft', badge: 'Bestseller', kind: 'photo', img: art('shrinathji'), imgs: [art('shrinathji-2')], place: 'wall', tryImg: cut('shrinathji'),
    detail: 'Kundan, pearls & gold · large panel', desc: 'Shrinathji under a gold-work arch, dressed in kundan, pearls and stones, with painted lotuses and a hand-set mirror border.' },
  { slug: 'radha-krishna', name: 'Radha Krishna', category: 'art', badge: 'New', kind: 'photo', img: art('radha-krishna'), imgs: [art('radha-krishna-room'), art('radha-krishna-2')], place: 'wall', tryImg: cut('radha-krishna'),
    detail: 'Acrylic on canvas · embellished', desc: 'Radha and Krishna in a palace jharokha above a lotus pond, with swans and cows, painted in acrylic and finished with metal flower embellishments.' },
  { slug: 'lakshmi-charan', name: 'Lakshmi charan', category: 'handicraft', kind: 'photo', img: art('lakshmi-charan'), place: 'wall', tryImg: cut('lakshmi-charan'),
    detail: 'Lippan art · round wall piece', desc: 'Goddess Lakshmi’s footsteps at the heart of a sun of mirror petals, ringed with pink lotuses on a deep purple base.' },
  { slug: 'lotus-mirror', name: 'Lotus mirror', category: 'handicraft', kind: 'photo', img: art('lotus-mirror'), place: 'wall', tryImg: cut('lotus-mirror'),
    detail: 'Hand-decorated wall mirror', desc: 'A round mirror framed with raised lotus petals in pink and orange, tiny clay flowers, mirror chips and gold outlines.' },
  { slug: 'ganesha-hexagon', name: 'Ganesha hexagon', category: 'handicraft', kind: 'photo', img: art('ganesha'), place: 'wall', tryImg: cut('ganesha'),
    detail: 'Lippan art · small wall piece', desc: 'A bright hexagon with Ganesha in raised clay at its centre, framed with diamond and round mirrors.' },
  { slug: 'campfire-meadow', name: 'Campfire meadow', category: 'art', kind: 'photo', img: art('campfire'),
    detail: 'Acrylic on oval board', desc: 'A camper van, a campfire and snowy peaks under a starry evening sky, with wildflowers in the meadow.' },
  { slug: 'palm-beach', name: 'Palm beach', category: 'art', kind: 'photo', img: art('palm'), place: 'wall', tryImg: cut('palm'),
    detail: 'Acrylic on mini canvas', desc: 'Swaying palms framing a turquoise shore under soft clouds, on a small stretched canvas.' },
  { slug: 'sunset-bookmark', name: 'Sunset bookmark', category: 'art', kind: 'photo', img: art('bookmark'),
    detail: 'Hand-painted bookmark', desc: 'A starry sunset sky over the hills with birds in flight, hand-painted with a shimmer finish. A small gift for readers.' },
  { slug: 'sunset-lotus-rangoli', name: 'Sunset lotus rangoli', category: 'handicraft', badge: 'New', kind: 'photo', img: art('sunset-lotus-rangoli'),
    detail: 'Reusable rangoli · with diya', desc: 'Layers of lotus petals in yellow, orange, red and plum, outlined in gold and pearls, with mirror flowers and a diya at the centre. Lay it out again every festival.' },
  { slug: 'pastel-lotus-rangoli', name: 'Pastel lotus rangoli', category: 'handicraft', kind: 'photo', img: art('pastel-lotus-rangoli'),
    detail: 'Reusable rangoli · with diya', desc: 'Soft pink, peach and aqua petals edged with pearls, gold beads and stone chains, with mirror drops and a glowing tealight in the middle.' },
  { slug: 'nine-diya-rangoli', name: 'Nine diya rangoli', category: 'handicraft', kind: 'photo', img: art('nine-diya-rangoli'),
    detail: 'Reusable rangoli · 9 tealights', desc: 'A big lotus in red and yellow holding nine tealight rounds in pink, green, orange and blue, all set with mirrors, kundan and pearls. Made for the entrance or the pooja room floor.' },
  { slug: 'orange-teal-rangoli', name: 'Orange & teal rangoli', category: 'handicraft', kind: 'photo', img: art('orange-teal-rangoli'),
    detail: 'Reusable rangoli · with diya', desc: 'Orange and yellow petals over deep teal, worked with gold beads, pearl rows, stone chains and mirror cut-outs around a central tealight.' },
  { slug: 'kundan-tealights-blue', name: 'Royal blue kundan tealights', category: 'handicraft', badge: 'Bestseller', kind: 'photo', img: art('kundan-tealights-blue'), imgs: [art('tealights-table')],
    detail: 'Tealight holders · set of 2', desc: 'Royal blue rounds with a burst of mirror petals around rings of pearls, kundan drops and blue stones. They sparkle as the flame moves.' },
  { slug: 'lotus-tealights-pink', name: 'Pink & purple lotus tealights', category: 'handicraft', kind: 'photo', img: art('lotus-tealights-pink'), imgs: [art('tealights-table')],
    detail: 'Tealight holders · set of 2', desc: 'A purple lotus in raised gold clay on a pink base, with mirror drops, pearls and a border of diamond mirrors on royal blue.' },
  { slug: 'lippan-tealights-red', name: 'Red & yellow lippan tealights', category: 'handicraft', kind: 'photo', img: art('lippan-tealights-red'), imgs: [art('tealights-table')],
    detail: 'Lippan tealight holders · set of 2', desc: 'Classic Kutch lippan rings in red and yellow clay, set with round, leaf and diamond mirrors and white dot work.' },
  { slug: 'pearl-tealights-red', name: 'Red pearl tealights', category: 'handicraft', kind: 'photo', img: art('pearl-tealights-red'), imgs: [art('tealights-table')],
    detail: 'Tealight holders · set of 2', desc: 'Rings of pearls, gold stone chain and small square mirrors on a red base, for a rich, festive glow.' },
  { slug: 'mirror-tealights-pink', name: 'Pink & red mirror tealights', category: 'handicraft', kind: 'photo', img: art('mirror-tealights-pink'),
    detail: 'Tealight holders · set of 2', desc: 'A red web of mirror petals inside a white clay ring, on a soft pink base dotted with round mirrors.' },
  { slug: 'mirror-tealights-sunny', name: 'Sunny mirror tealights', category: 'handicraft', kind: 'photo', img: art('mirror-tealights-sunny'),
    detail: 'Tealight holders · set of 2', desc: 'Orange centres with mirror leaves and dots, framed by a sunburst of diamond mirrors on bright yellow.' },
  { slug: 'mirror-tealights-purple', name: 'Purple & yellow mirror tealights', category: 'handicraft', kind: 'photo', img: art('mirror-tealights-purple'),
    detail: 'Tealight holders · set of 2', desc: 'Purple, yellow and royal blue rings with mirror spikes, mirror drops and a border of round mirrors.' },
  { slug: 'tealights-six-colour', name: 'Six colour tealight set', category: 'handicraft', kind: 'photo', img: art('tealights-six-colour'),
    detail: 'Tealight holders · set of 6', desc: 'Six small holders in green, pink, purple, yellow, orange and red, each with mirror drops, kundan and a ring of pearls. Lovely as a festive gift set.' },
  { slug: 'mandala-tile-tray', name: 'Mandala tile tray', category: 'handicraft', kind: 'photo', img: art('mandala-tile-tray'),
    detail: 'Hand-painted tray · wooden frame', desc: 'A long wooden tray painted with a patchwork of mandala tiles in rust, red and plum, finished with a glossy, wipe-clean coat.' },
]
