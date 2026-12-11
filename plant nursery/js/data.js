/* ==========================================================================
   GREEN HAVEN — Botanical Catalog & Editorial Data
   All prices are in Indian Rupees (INR ₹)
   ========================================================================== */

(function (global) {
  'use strict';

  var PRODUCTS = [
    {
      id: 'monstera-deliciosa',
      name: 'Monstera Deliciosa',
      botanicalName: 'Monstera deliciosa',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      tags: ['indoor', 'air-purifying', 'best-seller', 'featured'],
      badge: 'Best Seller',
      price: 1299,
      compareAtPrice: 1599,
      image: './assets/images/monstera-deliciosa.jpg',
      light: 'Bright Indirect',
      lightLevel: 'bright-indirect',
      water: 'Every 7 days',
      careLevel: 'Easy',
      petFriendly: false,
      height: '65–85 cm',
      humidity: 'Moderate to High',
      soil: 'Chunky Aroid Mix (Coco Chips, Perlite & Bark)',
      rating: 4.9,
      reviewCount: 142,
      inStock: true,
      shortDesc: 'Iconic split-leaf tropical statement plant nurtured in breathable nursery potting mix.',
      fullDesc: 'Grown in our sun-filtered Bengaluru glasshouse, this lush Monstera Deliciosa arrives with mature fenestrated leaves ready to anchor bright living rooms and reading corners. Naturally filters indoor air while adding sculptural architectural calm.',
      inTheBox: [
        'Healthy live Monstera Deliciosa (65–85 cm tall)',
        'Breathable nursery pot or chosen artisan planter',
        'Slow-release organic vermicompost top-dressing',
        'Printed Green Haven Monstera Care Card'
      ],
      variants: [
        { label: '6" Nursery Grow Pot', addPrice: 0 },
        { label: '6" Matte White Ceramic', addPrice: 350 },
        { label: '8" Fluted Sage Ceramic', addPrice: 600 }
      ]
    },
    {
      id: 'fiddle-leaf-fig',
      name: 'Fiddle Leaf Fig',
      botanicalName: 'Ficus lyrata',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      tags: ['indoor', 'best-seller', 'featured'],
      badge: 'Designer Favorite',
      price: 1899,
      compareAtPrice: 2299,
      image: './assets/images/fiddle-leaf-fig.jpg',
      light: 'Bright Filtered',
      lightLevel: 'bright-indirect',
      water: 'Every 7–10 days',
      careLevel: 'Moderate',
      petFriendly: false,
      height: '95–120 cm',
      humidity: 'Moderate (45–60%)',
      soil: 'Well-draining Loam & Perlite Mix',
      rating: 4.8,
      reviewCount: 98,
      inStock: true,
      shortDesc: 'Tall upright specimen with sculpted violin-shaped emerald foliage for sunlit interiors.',
      fullDesc: 'Our Fiddle Leaf Fig specimens are hardened under gentle ambient light so they adapt gracefully to Indian apartments. Place near an east or south-facing window with sheer curtains and rotate weekly for balanced upright growth.',
      inTheBox: [
        'Established single-stem Ficus Lyrata (95–120 cm)',
        'Selected nursery or ceramic planter',
        'Moisture & light placement guide'
      ],
      variants: [
        { label: '8" Nursery Grow Pot', addPrice: 0 },
        { label: '8" Ivory Ceramic Pot', addPrice: 450 },
        { label: '10" Artisan Terracotta', addPrice: 650 }
      ]
    },
    {
      id: 'snake-plant',
      name: 'Variegated Snake Plant',
      botanicalName: 'Dracaena trifasciata Laurentii',
      category: 'air-purifying',
      categoryLabel: 'Air-Purifying Plants',
      tags: ['indoor', 'air-purifying', 'best-seller'],
      badge: 'Air-Purifying',
      price: 549,
      compareAtPrice: 699,
      image: './assets/images/snake-plant.jpg',
      light: 'Low to Bright',
      lightLevel: 'low',
      water: 'Every 12–14 days',
      careLevel: 'Beginner',
      petFriendly: false,
      height: '45–60 cm',
      humidity: 'Low to Normal',
      soil: 'Sandy Fast-Draining Cactus Mix',
      rating: 4.9,
      reviewCount: 215,
      inStock: true,
      shortDesc: 'Architectural golden-edged blades that release fresh oxygen even overnight.',
      fullDesc: 'One of the hardiest indoor plants in the botanical world. Thrives effortlessly in air-conditioned bedrooms, low-light hallways, and work desks while absorbing airborne toxins and releasing oxygen through the night.',
      inTheBox: [
        'Multi-blade Variegated Sansevieria',
        'Root-stabilized coco-sand mix',
        'Care card with watering schedule'
      ],
      variants: [
        { label: '5" Nursery Grow Pot', addPrice: 0 },
        { label: '5" Matte White Ceramic', addPrice: 250 },
        { label: '7" Stone Cylindrical Pot', addPrice: 450 }
      ]
    },
    {
      id: 'peace-lily',
      name: 'Peace Lily Bloom',
      botanicalName: 'Spathiphyllum wallisii',
      category: 'air-purifying',
      categoryLabel: 'Air-Purifying Plants',
      tags: ['indoor', 'air-purifying', 'flowering', 'best-seller'],
      badge: 'NASA Top Pick',
      price: 649,
      compareAtPrice: 799,
      image: './assets/images/peace-lily.jpg',
      light: 'Low to Medium',
      lightLevel: 'low',
      water: 'Twice weekly',
      careLevel: 'Easy',
      petFriendly: false,
      height: '40–55 cm',
      humidity: 'Moderate to High',
      soil: 'Peat-free Coco Coir & Humus Mix',
      rating: 4.8,
      reviewCount: 164,
      inStock: true,
      shortDesc: 'Graceful white spathes over glossy deep-green leaves that thrive in indoor shade.',
      fullDesc: 'Peace Lilies bring serene minimalist elegance with crisp white blooms contrasting dark foliage. It even communicates when thirsty with a gentle leaf droop, bouncing back upright within hours of watering.',
      inTheBox: [
        'Full bushy Peace Lily plant with buds/blooms',
        'Choice of grow pot or ceramic planter',
        'Indoor shade care handbook'
      ],
      variants: [
        { label: '5" Nursery Grow Pot', addPrice: 0 },
        { label: '6" Matte White Ceramic', addPrice: 320 },
        { label: '6" Sage Glazed Ceramic', addPrice: 350 }
      ]
    },
    {
      id: 'zz-plant',
      name: 'Emerald ZZ Plant',
      botanicalName: 'Zamioculcas zamiifolia',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      tags: ['indoor', 'air-purifying'],
      badge: 'Low Light Hero',
      price: 799,
      compareAtPrice: 999,
      image: './assets/images/zz-plant.jpg',
      light: 'Low to Indirect',
      lightLevel: 'low',
      water: 'Every 14 days',
      careLevel: 'Beginner',
      petFriendly: false,
      height: '45–60 cm',
      humidity: 'Low',
      soil: 'Aerated Potting Mix with Pumice',
      rating: 4.9,
      reviewCount: 118,
      inStock: true,
      shortDesc: 'Waxy architectural stems built to flourish in low-light rooms with minimal watering.',
      fullDesc: 'With glossy deep emerald leaflets and drought-tolerant underground rhizomes, the ZZ Plant is virtually indestructible. Ideal for busy plant parents, home offices, and shaded corners.',
      inTheBox: [
        'Lush multi-shoot ZZ Plant',
        'Porous potting substrate',
        'Low-maintenance care card'
      ],
      variants: [
        { label: '5" Nursery Grow Pot', addPrice: 0 },
        { label: '6" Matte White Ceramic', addPrice: 320 },
        { label: '6" Charcoal Stoneware', addPrice: 380 }
      ]
    },
    {
      id: 'golden-pothos',
      name: 'Golden Pothos Trail',
      botanicalName: 'Epipremnum aureum',
      category: 'air-purifying',
      categoryLabel: 'Air-Purifying Plants',
      tags: ['indoor', 'air-purifying', 'best-seller'],
      badge: 'Best Seller',
      price: 399,
      compareAtPrice: 499,
      image: './assets/images/golden-pothos.jpg',
      light: 'Low to Indirect',
      lightLevel: 'low',
      water: 'Every 5–7 days',
      careLevel: 'Beginner',
      petFriendly: false,
      height: '30–45 cm Trailing',
      humidity: 'Normal',
      soil: 'Rich Coco-Compost Blend',
      rating: 4.9,
      reviewCount: 276,
      inStock: true,
      shortDesc: 'Cascading heart-shaped marbled leaves perfect for bookshelves and hanging planters.',
      fullDesc: 'Our nursery-grown Golden Pothos features vibrant cream-and-emerald variegation and dense trailing vines. A beloved indoor air-purifier that grows rapidly in bright or subdued indoor rooms.',
      inTheBox: [
        'Full trailing Golden Pothos in 5" pot',
        'Nutrient-rich organic potting mix',
        'Propagation & pruning tip sheet'
      ],
      variants: [
        { label: '5" Nursery Grow Pot', addPrice: 0 },
        { label: '5" Terracotta Pot', addPrice: 200 },
        { label: '6" Matte White Ceramic', addPrice: 300 }
      ]
    },
    {
      id: 'rubber-plant',
      name: 'Burgundy Rubber Plant',
      botanicalName: 'Ficus elastica Burgundy',
      category: 'indoor',
      categoryLabel: 'Indoor Plants',
      tags: ['indoor', 'air-purifying', 'featured'],
      badge: 'Statement Foliage',
      price: 949,
      compareAtPrice: 1199,
      image: './assets/images/rubber-plant.jpg',
      light: 'Bright Indirect',
      lightLevel: 'bright-indirect',
      water: 'Weekly',
      careLevel: 'Easy',
      petFriendly: false,
      height: '60–80 cm',
      humidity: 'Normal',
      soil: 'Balanced Bark & Compost Mix',
      rating: 4.8,
      reviewCount: 87,
      inStock: true,
      shortDesc: 'Rich mahogany-toned glossy leaves that lend gallery-worthy drama to white walls.',
      fullDesc: 'Ficus Elastica Burgundy unfurls ruby-red sheaths into deep oxblood-green broad leaves. Wipe leaves monthly with a damp cotton cloth to keep their natural sheen glowing and support air purification.',
      inTheBox: [
        'Healthy Burgundy Ficus (60–80 cm)',
        'Choice of grow pot or ceramic vessel',
        'Leaf polish & care guide'
      ],
      variants: [
        { label: '6" Nursery Grow Pot', addPrice: 0 },
        { label: '6" Matte White Ceramic', addPrice: 350 },
        { label: '8" Verona Fiberstone', addPrice: 550 }
      ]
    },
    {
      id: 'jade-plant',
      name: 'Mini Jade Crassula',
      botanicalName: 'Crassula ovata',
      category: 'succulents',
      categoryLabel: 'Succulents',
      tags: ['indoor', 'succulents', 'best-seller'],
      badge: 'Prosperity Classic',
      price: 449,
      compareAtPrice: 549,
      image: './assets/images/jade-plant.jpg',
      light: 'Bright Sun / Window',
      lightLevel: 'full-sun',
      water: 'Every 10–14 days',
      careLevel: 'Beginner',
      petFriendly: false,
      height: '20–30 cm',
      humidity: 'Dry to Normal',
      soil: 'Gritty Mineral Succulent Mix',
      rating: 4.8,
      reviewCount: 153,
      inStock: true,
      shortDesc: 'Sculptural woody stems and plump jade-green leaves loved on sunny window ledges.',
      fullDesc: 'Traditionally cherished as a botanical symbol of harmony and prosperity, Crassula Ovata develops a miniature bonsai-like trunk over time. Thrives on bright sunny balconies or sunlit study desks.',
      inTheBox: [
        'Well-rooted Jade Plant (20–30 cm)',
        'Fast-draining mineral succulent blend',
        'Succulent watering calendar'
      ],
      variants: [
        { label: '4" Nursery Grow Pot', addPrice: 0 },
        { label: '4" Jaipur Terracotta', addPrice: 180 },
        { label: '5" Matte Cream Ceramic', addPrice: 260 }
      ]
    },
    {
      id: 'echeveria-rosette',
      name: 'Echeveria Elegans Rosette',
      botanicalName: 'Echeveria elegans',
      category: 'succulents',
      categoryLabel: 'Succulents',
      tags: ['indoor', 'outdoor', 'succulents'],
      badge: 'Pet Friendly',
      price: 349,
      compareAtPrice: 429,
      image: './assets/images/echeveria.jpg',
      light: 'Bright Morning Sun',
      lightLevel: 'full-sun',
      water: 'Every 10–12 days',
      careLevel: 'Beginner',
      petFriendly: true,
      height: '12–18 cm',
      humidity: 'Low',
      soil: 'Pumice & Coarse River Sand Mix',
      rating: 4.7,
      reviewCount: 91,
      inStock: true,
      shortDesc: 'Symmetrical silvery-sage rosette succulent ideal for bright desks and dish gardens.',
      fullDesc: 'Known as the Mexican Snowball, Echeveria Elegans forms tight geometric petals coated in a natural powdery farina that protects against intense sun. Non-toxic to cats and dogs.',
      inTheBox: [
        'Mature single rosette Echeveria (12–18 cm spread)',
        'Porous lava-rock & coco mix',
        'Pet-safe succulent care note'
      ],
      variants: [
        { label: '4" Nursery Grow Pot', addPrice: 0 },
        { label: '4" Fluted Ivory Ceramic', addPrice: 220 },
        { label: '4" Breathable Terracotta', addPrice: 170 }
      ]
    },
    {
      id: 'areca-palm',
      name: 'Golden Areca Palm',
      botanicalName: 'Dypsis lutescens',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      tags: ['outdoor', 'indoor', 'air-purifying', 'featured'],
      badge: 'Pet Friendly',
      price: 1149,
      compareAtPrice: 1399,
      image: './assets/images/areca-palm.jpg',
      light: 'Bright Filtered / Patio',
      lightLevel: 'bright-indirect',
      water: 'Twice weekly',
      careLevel: 'Easy',
      petFriendly: true,
      height: '100–130 cm',
      humidity: 'Moderate to High',
      soil: 'Aerated Organic Loam Mix',
      rating: 4.9,
      reviewCount: 136,
      inStock: true,
      shortDesc: 'Feathery golden-green fronds that act as a natural humidifier for living rooms and patios.',
      fullDesc: 'Multi-cane Golden Areca Palm cultivated for dense lush fronds from base to crown. Safe for pets and children, and renowned for boosting indoor humidity and screening bright balcony corners.',
      inTheBox: [
        'Full multi-stem Areca Palm (100–130 cm)',
        'Selected pot & moisture-retentive mulch',
        'Frond misting & placement tips'
      ],
      variants: [
        { label: '8" Nursery Grow Pot', addPrice: 0 },
        { label: '10" Matte Fiberstone', addPrice: 650 },
        { label: '10" Natural Terracotta', addPrice: 500 }
      ]
    },
    {
      id: 'bougainvillea-bloom',
      name: 'Royal Pink Bougainvillea',
      botanicalName: 'Bougainvillea glabra',
      category: 'flowering',
      categoryLabel: 'Flowering Plants',
      tags: ['outdoor', 'flowering', 'best-seller'],
      badge: 'Vibrant Bloomer',
      price: 699,
      compareAtPrice: 849,
      image: './assets/images/bougainvillea.jpg',
      light: 'Full Direct Sun',
      lightLevel: 'full-sun',
      water: 'Twice weekly',
      careLevel: 'Easy',
      petFriendly: true,
      height: '65–90 cm',
      humidity: 'Warm & Sunny',
      soil: 'Well-draining Red Soil & Compost',
      rating: 4.8,
      reviewCount: 112,
      inStock: true,
      shortDesc: 'Sun-loving terrace showstopper bursting with vivid magenta-pink papery bracts.',
      fullDesc: 'Trained into a compact bush form for Indian balconies and sunlit terraces. The more sunshine it receives, the richer its blooms appear. Drought-hardy once established.',
      inTheBox: [
        'Blooming compact Bougainvillea bush',
        'Terrace soil blend with neem cake',
        'Bloom-boosting pruning guide'
      ],
      variants: [
        { label: '7" Nursery Grow Pot', addPrice: 0 },
        { label: '8" Jaipur Terracotta', addPrice: 400 },
        { label: '10" Verona Stone Planter', addPrice: 650 }
      ]
    },
    {
      id: 'hibiscus-scarlet',
      name: 'Tropical Scarlet Hibiscus',
      botanicalName: 'Hibiscus rosa-sinensis',
      category: 'flowering',
      categoryLabel: 'Flowering Plants',
      tags: ['outdoor', 'flowering'],
      badge: 'Pollinator Magnet',
      price: 599,
      compareAtPrice: 749,
      image: './assets/images/hibiscus.jpg',
      light: 'Full Direct Sun',
      lightLevel: 'full-sun',
      water: 'Every 2–3 days',
      careLevel: 'Easy',
      petFriendly: true,
      height: '55–75 cm',
      humidity: 'Warm Tropical',
      soil: 'Compost-enriched Garden Loam',
      rating: 4.7,
      reviewCount: 84,
      inStock: true,
      shortDesc: 'Velvety crimson trumpet flowers that attract butterflies to balconies and gardens.',
      fullDesc: 'Grafted Indian garden variety prized for continuous large blooms throughout warmer months. Pre-fed with organic seaweed and potash blend to support vigorous budding.',
      inTheBox: [
        'Healthy budded Hibiscus shrub',
        'Potash-rich organic fertilizer sachet',
        'Outdoor flowering care card'
      ],
      variants: [
        { label: '7" Nursery Grow Pot', addPrice: 0 },
        { label: '8" Terracotta Planter', addPrice: 380 },
        { label: '8" Matte Charcoal Pot', addPrice: 520 }
      ]
    },
    {
      id: 'mogra-jasmine',
      name: 'Fragrant Mogra Jasmine',
      botanicalName: 'Jasminum sambac',
      category: 'flowering',
      categoryLabel: 'Flowering Plants',
      tags: ['outdoor', 'flowering', 'best-seller'],
      badge: 'Scented Blooms',
      price: 499,
      compareAtPrice: 629,
      image: './assets/images/jasmine.jpg',
      light: 'Full Sun',
      lightLevel: 'full-sun',
      water: 'Every 2–3 days',
      careLevel: 'Easy',
      petFriendly: true,
      height: '45–65 cm',
      humidity: 'Warm',
      soil: 'Fertile Coco-Soil Mix',
      rating: 4.9,
      reviewCount: 189,
      inStock: true,
      shortDesc: 'Beloved Arabian jasmine prized for intensely aromatic ivory blooms at dusk.',
      fullDesc: 'Nothing transforms an Indian balcony evening like fresh Mogra blossoms. Our nursery-hardened bush variety produces dense clusters of fragrant double-petal white flowers.',
      inTheBox: [
        'Dense leafy Mogra Jasmine plant',
        'Organic compost enriched soil',
        'Seasonal deadheading tips'
      ],
      variants: [
        { label: '6" Nursery Grow Pot', addPrice: 0 },
        { label: '7" Jaipur Terracotta', addPrice: 340 },
        { label: '7" Ivory Ceramic Pot', addPrice: 440 }
      ]
    },
    {
      id: 'olive-tree',
      name: 'Dwarf Mediterranean Olive',
      botanicalName: 'Olea europaea',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      tags: ['outdoor', 'featured'],
      badge: 'Architectural',
      price: 2499,
      compareAtPrice: 2999,
      image: './assets/images/olive-tree.jpg',
      light: 'Full Sun',
      lightLevel: 'full-sun',
      water: 'Weekly',
      careLevel: 'Moderate',
      petFriendly: true,
      height: '105–130 cm',
      humidity: 'Dry to Moderate',
      soil: 'Sandy Mediterranean Mineral Mix',
      rating: 4.9,
      reviewCount: 54,
      inStock: true,
      shortDesc: 'Silvery-sage evergreen foliage and sculpted trunk for contemporary sunlit terraces.',
      fullDesc: 'An heirloom-inspired ornamental tree featuring shimmering sage-gray undersides and an upright sculptural canopy. Ideal for sun-drenched patios, rooftop decks, and courtyard entries.',
      inTheBox: [
        'Trained standard Olive Tree (105–130 cm)',
        'Mediterranean grit-enriched substrate',
        'Terrace sunlight & pruning guide'
      ],
      variants: [
        { label: '10" Nursery Grow Pot', addPrice: 0 },
        { label: '10" Verona Stone Planter', addPrice: 750 },
        { label: '12" Tall Terracotta', addPrice: 850 }
      ]
    },
    {
      id: 'bird-of-paradise',
      name: 'Bird of Paradise',
      botanicalName: 'Strelitzia nicolai',
      category: 'outdoor',
      categoryLabel: 'Outdoor Plants',
      tags: ['outdoor', 'indoor', 'featured'],
      badge: 'Resort Aesthetic',
      price: 1699,
      compareAtPrice: 1999,
      image: './assets/images/bird-of-paradise.jpg',
      light: 'Bright Sun / Patio',
      lightLevel: 'bright-indirect',
      water: 'Weekly',
      careLevel: 'Easy',
      petFriendly: false,
      height: '95–125 cm',
      humidity: 'Moderate to High',
      soil: 'Rich Well-Draining Tropical Mix',
      rating: 4.8,
      reviewCount: 79,
      inStock: true,
      shortDesc: 'Broad banana-like architectural fans bringing resort luxury to verandas and bright rooms.',
      fullDesc: 'Strelitzia Nicolai makes an instant botanical statement with sturdy upright petioles and sweeping deep-green leaves. Thrives on sunlit balconies, covered patios, or spacious floor-to-ceiling windows.',
      inTheBox: [
        'Mature multi-fan Strelitzia (95–125 cm)',
        'Selected pot with drainage setup',
        'Care & placement manual'
      ],
      variants: [
        { label: '8" Nursery Grow Pot', addPrice: 0 },
        { label: '10" Matte White Ceramic', addPrice: 650 },
        { label: '10" Verona Fiberstone', addPrice: 750 }
      ]
    },
    {
      id: 'aloe-vera',
      name: 'Organic Aloe Vera',
      botanicalName: 'Aloe barbadensis miller',
      category: 'succulents',
      categoryLabel: 'Succulents',
      tags: ['outdoor', 'indoor', 'succulents', 'air-purifying'],
      badge: 'Wellness Essential',
      price: 399,
      compareAtPrice: 499,
      image: './assets/images/aloe-vera.jpg',
      light: 'Bright Sun',
      lightLevel: 'full-sun',
      water: 'Every 10–14 days',
      careLevel: 'Beginner',
      petFriendly: false,
      height: '30–45 cm',
      humidity: 'Low',
      soil: 'Coarse Cactus & Perlite Blend',
      rating: 4.8,
      reviewCount: 147,
      inStock: true,
      shortDesc: 'Plump soothing gel-rich rosettes grown organically without chemical pesticides.',
      fullDesc: 'Cultivated in 100% organic mineral compost for clean home skincare and kitchen use. Aloe Vera loves warm sunny windowsills or balcony ledges and naturally multiplies with baby pups.',
      inTheBox: [
        'Thick-leaved organic Aloe Vera rosette',
        'Pesticide-free succulent substrate',
        'Care & harvesting tips'
      ],
      variants: [
        { label: '5" Nursery Grow Pot', addPrice: 0 },
        { label: '5" Jaipur Terracotta', addPrice: 200 },
        { label: '6" Matte White Ceramic', addPrice: 300 }
      ]
    },
    {
      id: 'kyoto-ceramic-pot',
      name: 'Kyoto Faceted Ceramic Planter',
      botanicalName: 'Hand-glazed Stoneware • 7" Diameter',
      category: 'pots',
      categoryLabel: 'Pots & Planters',
      tags: ['pots', 'featured'],
      material: 'Ceramic',
      badge: 'Artisan Crafted',
      price: 1199,
      compareAtPrice: 1449,
      image: './assets/images/pot-ceramic-fluted.jpg',
      light: 'Drainage Hole + Saucer',
      lightLevel: 'indoor-pot',
      water: 'Matte Ivory Glaze',
      careLevel: 'Fits 5"–6" Pots',
      petFriendly: true,
      height: '18 cm H × 18 cm Ø',
      humidity: 'Indoor / Covered Patio',
      soil: 'Includes Matching Catch Tray',
      rating: 4.9,
      reviewCount: 93,
      inStock: true,
      shortDesc: 'Sculpted geometric facets in warm alabaster stoneware with crisp satin finish.',
      fullDesc: 'Wheel-thrown and hand-carved stoneware planter finished in a satin eggshell glaze. Features a crisp pre-drilled drainage hole and snug fitted drip saucer to protect hardwood consoles and marble sills.',
      inTheBox: [
        'Kyoto 7" Faceted Ceramic Planter',
        'Matching glazed ceramic saucer',
        'Mesh drainage screen pad'
      ],
      variants: [
        { label: 'Alabaster White (7")', addPrice: 0 },
        { label: 'Soft Sage Matte (7")', addPrice: 100 },
        { label: 'Alabaster Large (9")', addPrice: 350 }
      ]
    },
    {
      id: 'jaipur-terracotta-pot',
      name: 'Jaipur Breathable Terracotta Pot',
      botanicalName: 'Kiln-Fired Natural Clay • 8" Diameter',
      category: 'pots',
      categoryLabel: 'Pots & Planters',
      tags: ['pots', 'best-seller'],
      material: 'Terracotta',
      badge: 'Root Health',
      price: 899,
      compareAtPrice: 1099,
      image: './assets/images/pot-terracotta.jpg',
      light: 'Porous Clay Walls',
      lightLevel: 'outdoor-pot',
      water: 'Includes Matching Tray',
      careLevel: 'Fits 6"–7" Pots',
      petFriendly: true,
      height: '21 cm H × 20 cm Ø',
      humidity: 'All-Weather Breathable',
      soil: 'Prevents Overwatering & Root Rot',
      rating: 4.8,
      reviewCount: 121,
      inStock: true,
      shortDesc: 'Hand-thrown porous clay planter that naturally wicks excess moisture from delicate roots.',
      fullDesc: 'Crafted by Jaipur ceramicists using mineral-rich terracotta clay. Natural micro-pores let air reach plant roots and help prevent soggy soil—perfect for succulents, Jade, Bougainvillea, and Olive trees.',
      inTheBox: [
        '8" Hand-thrown Terracotta Planter',
        'Sealed terracotta drip saucer',
        'Silicone furniture feet pads'
      ],
      variants: [
        { label: 'Classic Cylinder (8")', addPrice: 0 },
        { label: 'Tall Tapered (10")', addPrice: 300 }
      ]
    },
    {
      id: 'verona-fiberstone-pot',
      name: 'Verona Matte Fiberstone Planter',
      botanicalName: 'Lightweight Weatherproof Composite • 10"',
      category: 'pots',
      categoryLabel: 'Pots & Planters',
      tags: ['pots', 'featured'],
      material: 'Fiberstone',
      badge: 'Indoor / Outdoor',
      price: 1799,
      compareAtPrice: 2199,
      image: './assets/images/pot-fiberstone.jpg',
      light: 'UV & Frost Resistant',
      lightLevel: 'outdoor-pot',
      water: 'Removable Drain Plug',
      careLevel: 'Fits 8"–9" Pots',
      petFriendly: true,
      height: '28 cm H × 26 cm Ø',
      humidity: 'All-Weather Stone Look',
      soil: '60% Lighter Than Concrete',
      rating: 4.9,
      reviewCount: 68,
      inStock: true,
      shortDesc: 'Sculptural matte limestone aesthetic in featherlight weatherproof stone composite.',
      fullDesc: 'Engineered from crushed limestone and fiberglass reinforcement for balconies, living rooms, and entryways. Delivers the weighty presence of carved stone at a fraction of the weight.',
      inTheBox: [
        '10" Verona Fiberstone Planter',
        'Removable rubber drainage stopper',
        'Care & cleaning guide'
      ],
      variants: [
        { label: 'Limestone Chalk (10")', addPrice: 0 },
        { label: 'Slate Charcoal (10")', addPrice: 0 },
        { label: 'Limestone Grand (12")', addPrice: 500 }
      ]
    },
    {
      id: 'nordic-pedestal-planter',
      name: 'Nordic Cedar Pedestal Planter',
      botanicalName: 'Seasoned Wood Stand & Glazed Ceramic',
      category: 'pots',
      categoryLabel: 'Pots & Planters',
      tags: ['pots', 'featured'],
      material: 'Wood & Ceramic',
      badge: 'Elevated Stand',
      price: 1549,
      compareAtPrice: 1899,
      image: './assets/images/pot-brass-stand.jpg',
      light: 'Solid Timber Pedestal',
      lightLevel: 'indoor-pot',
      water: 'Indoor / Covered Deck',
      careLevel: 'Fits 5"–6" Pots',
      petFriendly: true,
      height: '58 cm Total Height',
      humidity: 'Weather-Sealed Finish',
      soil: 'Includes Ceramic Dish Pot',
      rating: 4.9,
      reviewCount: 104,
      inStock: true,
      shortDesc: 'Architectural cedar pedestal stand paired with a hand-painted porcelain planter dish.',
      fullDesc: 'Elevate trailing greenery, bonsai, or spider plants into sunlit corners. Crafted from sustainably harvested timber sealed against moisture, complete with a glazed porcelain planter.',
      inTheBox: [
        'Hand-glazed Porcelain Planter Dish',
        'Seasoned Cedar Pedestal Stand',
        'Soft floor-protecting foot pads'
      ],
      variants: [
        { label: 'Medium Pedestal (58 cm)', addPrice: 0 },
        { label: 'Tall Pedestal (76 cm)', addPrice: 350 }
      ]
    }
  ];

  var PROMO_CODES = {
    'GREEN10': { type: 'percent', value: 10, label: '10% Botanical Welcome Discount' },
    'HAVEN200': { type: 'flat', value: 200, label: '₹200 Flat Nursery Credit' }
  };

  var SAMPLE_REVIEWS = [
    {
      author: 'Ananya Deshmukh',
      city: 'Bengaluru',
      rating: 5,
      text: 'Arrived in plastic-free honeycomb wrapping with zero soil spill! The foliage looked even healthier and fuller than the studio photos.'
    },
    {
      author: 'Rohan Malhotra',
      city: 'Mumbai',
      rating: 5,
      text: 'Ordered with the matte white ceramic pot upgrade. The potting mix is airy and well-draining, and the printed care card was genuinely helpful.'
    },
    {
      author: 'Meera Krishnan',
      city: 'New Delhi',
      rating: 5,
      text: 'Three weeks in and two new leaves are already unfurling. Best packaging I have ever seen for live plants shipped across India.'
    }
  ];

  var FREE_SHIPPING_THRESHOLD = 1499;
  var SHIPPING_FEE = 99;

  global.GreenHavenData = {
    PRODUCTS: PRODUCTS,
    PROMO_CODES: PROMO_CODES,
    SAMPLE_REVIEWS: SAMPLE_REVIEWS,
    FREE_SHIPPING_THRESHOLD: FREE_SHIPPING_THRESHOLD,
    SHIPPING_FEE: SHIPPING_FEE
  };
})(window);
