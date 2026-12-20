// Radhika's design (Design Studio) projects, taken from her Behance and LinkedIn.
// `desc` is only filled where she wrote one; otherwise the project shows pictures only.
// Images live in public/media/work/. The first image is the card cover.

export const workCats = [
  { slug: 'packaging', name: 'Packaging' },
  { slug: 'branding', name: 'Brand identity' },
  { slug: 'print', name: 'Print & stationery' },
  { slug: 'exhibition', name: 'Exhibition' },
]

const be = (n) => `/media/work/${n}.webp`

export const work = [
  {
    slug: 'auto-flow-toothpaste',
    title: 'Auto Flow kids toothpaste',
    type: 'Packaging series',
    cat: 'packaging',
    imgs: [be('toothpaste')],
    desc: 'A colourful packaging series for a kids’ toothpaste brand with three playful flavours. Character illustration, modern typography and pastel colours come together in a fun, memorable, shelf-ready product line.',
  },
  {
    slug: 'stick-n-smile',
    title: 'Stick ’n’ Smile toothbrushes',
    type: 'Kids packaging',
    cat: 'packaging',
    imgs: [be('stick_n_smile'), be('stick_n_smile_2')],
    desc: 'Packaging and mockups for a children’s care brand, made to feel playful, safe and parent-friendly while staying attractive to little ones. Bright colours and friendly animal illustrations help it stand out on the shelf.',
  },
  {
    slug: 'auto-flow-wet-wipes',
    title: 'Auto Flow wet wipes',
    type: 'Product branding & packaging',
    cat: 'packaging',
    imgs: [be('wet_wipes'), be('wet_wipes_2')],
    desc: 'A clean, modern and playful pack for a baby wet wipes brand. Soft pastel tones, minimal illustrations and clear product information say freshness, purity and gentle care to parents.',
  },
  {
    slug: 'klear-bloom',
    title: 'Klear Bloom feeding bottle',
    type: 'Bottle packaging',
    cat: 'packaging',
    imgs: [be('klear_bloom'), be('klear_bloom_2')],
  },
  {
    slug: 'meghna-colour-chem',
    title: 'Meghna Colour Chem',
    type: 'Exhibition stall branding',
    cat: 'exhibition',
    wide: 'w2',
    imgs: [be('meghna')],
  },
  {
    slug: 'modern-sunday',
    title: 'Modern Sunday',
    type: 'Brand identity',
    cat: 'branding',
    imgs: [be('modern_sunday'), be('modern_sunday_2'), be('modern_sunday_3')],
    desc: 'Identity for a clothing label built on the idea of a pause: stepping out of the noise and slowing down. The mark joins a pause symbol with a rising sun, simple enough to work on clothing, embroidery, labels and screens.',
  },
  {
    slug: 'kasturi',
    title: 'Kasturi',
    type: 'Logo design',
    cat: 'branding',
    imgs: [be('kasturi_logo')],
  },
  {
    slug: 'eco-tray',
    title: 'Eco Tray',
    type: 'Package design',
    cat: 'packaging',
    wide: 'w1',
    imgs: [be('eco_tray')],
  },
  {
    slug: 'sunshine',
    title: 'Sunshine',
    type: 'Logo design',
    cat: 'branding',
    imgs: [be('sunshine_logo')],
  },
  {
    slug: 'fleek-ceramine',
    title: 'Fleek CeraMine series',
    type: 'Catalogue design',
    cat: 'print',
    imgs: [be('fleek_catalogue'), be('fleek_catalogue_2')],
  },
  {
    slug: 'finca',
    title: 'Finca',
    type: 'Restaurant menu design',
    cat: 'print',
    imgs: [be('finca_menu'), be('finca_menu_2')],
  },
  {
    slug: 'the-gold-leaf',
    title: 'The Gold Leaf',
    type: 'Business card',
    cat: 'print',
    imgs: [be('gold_leaf')],
  },
  {
    slug: 'summer-camp',
    title: 'Summer camp',
    type: 'Flyer design',
    cat: 'print',
    imgs: [be('summer_flyer')],
  },
]
