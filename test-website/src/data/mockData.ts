import type { Product, MaterialSpec, RunwayLook } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'frame-jacket-01',
    code: 'L26-J01',
    name: 'FRAME JACKET 01',
    category: 'outer',
    categoryLabel: '01 — OUTER STRUCTURES',
    price: 2850,
    description: 'Flagship structural jacket engineered in 2.2mm oiled calfskin. Internal fiberglass armature cantilevers the shoulder 42mm beyond the natural clavicle axis, transferring downward garment mass to a hidden lumbar suspension belt.',
    details: [
      'Cantilevered shoulder box with internal high-modulus carbon/fiber reinforcement',
      'Continuous double-needle saddle stitch with 0.8mm waxed cord',
      'Industrial oxidized titanium snap closures with mechanical tactile detention',
      'Concealed internal suspension strap system for gravitational mass distribution',
      'Beveled asymmetric storm placket with bonded wind barrier'
    ],
    materials: '100% Full-grain French Calfskin / Cupro Twill Lining / Titanium Alloy Hardware',
    weight: '2,140g',
    origin: 'Atelier Lith, Pantin, France',
    images: [
      '/images/frame-jacket-front.jpg',
      '/images/frame-jacket-angle.jpg',
      '/images/frame-jacket-grain.jpg',
      '/images/macro-seam.jpg'
    ],
    sizes: ['46', '48', '50', '52'],
    inStock: true,
    featured: true
  },
  {
    id: 'cantilever-overcoat',
    code: 'L26-C01',
    name: 'CANTILEVER OVERCOAT',
    category: 'outer',
    categoryLabel: '01 — OUTER STRUCTURES',
    price: 3450,
    description: 'Monolithic floor-length coat constructed from 840gsm double-faced felted melton wool. Structured with an integrated collar stay and a clean, ventless silhouette that behaves like a rigid geometric obelisk.',
    details: [
      'Double-faced 840gsm architectural felted wool',
      'Zero-vent monolithic drape maintaining rigid rectangular column',
      'Hidden cold-rolled steel hook-and-eye throat closure',
      'Deep vertical slash pockets aligned with continuous vertical side seams',
      'Bonded interior seam margins taped with waterproof polyurethane'
    ],
    materials: '90% Wool, 10% Cashmere / Matte Anodized Steel Closures',
    weight: '2,820g',
    origin: 'Atelier Lith, Pantin, France',
    images: [
      '/images/overcoat.jpg',
      '/images/hero-monolith.jpg'
    ],
    sizes: ['46', '48', '50'],
    inStock: true
  },
  {
    id: 'compression-parka',
    code: 'L26-P02',
    name: 'COMPRESSION PARKA',
    category: 'outer',
    categoryLabel: '01 — OUTER STRUCTURES',
    price: 2600,
    description: 'Laminated high-density cotton-nylon canvas with external cinching rails. Radial tension straps permit volume modulation across the thorax from full volumetric shelter to compressed torso sheath.',
    details: [
      'Triple-layer bonded micro-twill with membrane barrier (20,000mm hydrostatic head)',
      'Dual continuous lateral cinch rails with bead-blasted aluminum tension cams',
      'Rigid architectural brimmed hood with integrated copper wire mold',
      'Full two-way 10mm Raccagni industrial zipper in gunmetal'
    ],
    materials: '68% Cotton, 32% Polyamide / Machined Aircraft Aluminum Cams',
    weight: '1,650g',
    origin: 'Atelier Lith, Biella, Italy',
    images: [
      '/images/parka.jpg',
      '/images/runway-monolith.jpg'
    ],
    sizes: ['44', '46', '48', '50', '52'],
    inStock: true
  },
  {
    id: 'seam-bonded-vest',
    code: 'L26-V04',
    name: 'SEAM-BONDED VEST',
    category: 'outer',
    categoryLabel: '01 — OUTER STRUCTURES',
    price: 1780,
    description: 'Rigid load-bearing chest vest in vegetable-tanned horsehide. Worn over garments to stabilize thoracic posture and host external modular stowage pockets.',
    details: [
      'Vegetable-tanned 1.8mm Italian horsehide with wax buffing',
      'Exposed external steel rivets at critical load junctions',
      'Quick-release magnetic fidlock sternum clasp',
      'Laser-perforated lumbar ventilation array'
    ],
    materials: '100% Horsehide / Cold-worked Steel Fasteners',
    weight: '890g',
    origin: 'Atelier Lith, Tuscany, Italy',
    images: [
      '/images/vest.jpg',
      '/images/campaign-monolith.jpg'
    ],
    sizes: ['46', '48', '50'],
    inStock: true
  },
  {
    id: 'shear-tension-top',
    code: 'L26-T01',
    name: 'SHEAR TENSION KNIT',
    category: 'second-skin',
    categoryLabel: '02 — SECOND SKIN',
    price: 940,
    description: 'Dense seamless ribbed knit with anisotropic elasticity. The weave is engineered with high-tension diagonal bands that trace the latissimus dorsi and pectoralis major, exerting constant gentle compressive resistance.',
    details: [
      'Variable-gauge tubular knit in unbleached compact merino and elastane',
      'Exposed spinal tension ridge knitted in double-ply reinforcement',
      'Extended anatomical thumbhole cuffs with overlocked edge seams',
      'High funnel neck with sculpted throat contour'
    ],
    materials: '88% Extra-fine Merino Wool, 12% Technical Elastane',
    weight: '440g',
    origin: 'Atelier Lith, Milan, Italy',
    images: [
      '/images/knit.jpg',
      '/images/runway-horizon.jpg'
    ],
    sizes: ['44', '46', '48', '50'],
    inStock: true
  },
  {
    id: 'load-distribution-turtleneck',
    code: 'L26-T03',
    name: 'LOAD TURTLENECK',
    category: 'second-skin',
    categoryLabel: '02 — SECOND SKIN',
    price: 880,
    description: 'Fine-gauge graphite sweater with bonded shoulder yoke. Built to eliminate pressure points when worn beneath heavy shear coats and cantilever jackets.',
    details: [
      '18-gauge ultrafine silk-cashmere blend',
      'Seamless micro-welded shoulder reinforcement inserts',
      'Raw-edge laser cut hem and cuffs',
      'Naturally temperature-modulating yarn treatment'
    ],
    materials: '70% Silk, 30% Mongolian Cashmere',
    weight: '310g',
    origin: 'Atelier Lith, Biella, Italy',
    images: [
      '/images/runway-horizon.jpg',
      '/images/knit.jpg'
    ],
    sizes: ['46', '48', '50', '52'],
    inStock: true
  },
  {
    id: 'monolith-derby',
    code: 'L26-B01',
    name: 'MONOLITH DERBY',
    category: 'footing',
    categoryLabel: '03 — FOOTING',
    price: 1420,
    description: 'Chiseled brutalist derby featuring a 55mm platform sole carved with stark architectural bevels. Goodyear welted onto an ultra-dense Vibram compound designed to anchor the wearer securely to the ground plane.',
    details: [
      'Box-calf leather polished with bone-meal burnish',
      'Architecturally chamfered square toe block',
      'Goodyear 360° storm welt with double stitch row',
      'Custom monolithic Vibram rubber lug unit with hollow shock chamber',
      'Blinded eyelets with flat waxed cotton cord'
    ],
    materials: '100% French Calfskin / Dense Vulcanized Rubber',
    weight: '1,780g (Pair)',
    origin: 'Atelier Lith, Northampton, UK',
    images: [
      '/images/derby.jpg',
      '/images/boot.jpg'
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    inStock: true
  },
  {
    id: 'foundation-runway-boot',
    code: 'L26-B02',
    name: 'FOUNDATION RUNWAY BOOT',
    category: 'footing',
    categoryLabel: '03 — FOOTING',
    price: 1850,
    description: 'Knee-high architectural boot in heavy oiled calf. Features an exaggerated cantilever heel structure that extends 30mm behind the calcaneus, creating a continuous line of force from thigh to ground.',
    details: [
      'Full-grain calfskin shaft with zero lining for direct leather contact',
      'Cantilevered stacked leather and rubber heel block (65mm)',
      'Heavy-duty industrial side zip in oxidized gunmetal',
      'Reinforced internal counter and steel shank support'
    ],
    materials: '100% French Calfskin / Stacked Veg-Tan Leather & Vibram Heel',
    weight: '2,200g (Pair)',
    origin: 'Atelier Lith, Civitanova Marche, Italy',
    images: [
      '/images/boot.jpg',
      '/images/derby.jpg'
    ],
    sizes: ['41', '42', '43', '44', '45'],
    inStock: true
  },
  {
    id: 'load-tote-01',
    code: 'L26-O01',
    name: 'LOAD TOTE 01',
    category: 'objects',
    categoryLabel: '04 — OBJECTS',
    price: 1650,
    description: 'Geometric tote constructed from 3.5mm bridle leather panels anchored to a central cold-rolled steel carry rod. Operates as a rigid volumetric carrier with zero distortion under 25kg of load.',
    details: [
      'Rigid 3.5mm English bridle leather with beveled glass-burnished edges',
      'Solid cold-rolled steel carry beam with knurled grip segment',
      'Four precision-milled titanium foot studs',
      'Internal structured sleeve sized for architectural folios and laptops',
      'Blind debossed LITH / LOAD BEARING technical identity plate'
    ],
    materials: '100% Bridle Leather / CNC-Milled Steel and Titanium',
    weight: '1,420g',
    origin: 'Atelier Lith, Pantin, France',
    images: [
      '/images/tote.jpg',
      '/images/harness.jpg'
    ],
    sizes: ['ONE SIZE (420 x 360 x 140 mm)'],
    inStock: true
  },
  {
    id: 'tension-strap-harness',
    code: 'L26-O02',
    name: 'TENSION HARNESS 02',
    category: 'objects',
    categoryLabel: '04 — OBJECTS',
    price: 920,
    description: 'Dual-shoulder load-harness with quick-release aerospace buckles. Designed to cinch outer coats or be worn as an autonomous structural statement over fine gauge second skin knits.',
    details: [
      '40mm vegetable-tanned cowhide webbing with saddle-stitched borders',
      'Dual precision cobra-style load rated buckles in matte charcoal',
      'Laser-etched metric calibration rules along strap lengths',
      'Integrated rear cross-brace in 3mm oxidized spring steel'
    ],
    materials: 'Saddle Leather / 7075-T6 Aerospace Aluminum',
    weight: '640g',
    origin: 'Atelier Lith, Pantin, France',
    images: [
      '/images/harness.jpg',
      '/images/tote.jpg'
    ],
    sizes: ['REGULAR', 'EXTENDED'],
    inStock: true
  }
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    id: 'leather',
    number: '01',
    name: 'CALFSKIN LEATHER',
    subtitle: 'TENSILE MEMBRANE / 2.2MM',
    description: 'Sourced from western French heritage tanneries. Vegetable-tanned over 45 days in chestnut liquor, then vacuum-dried to compress the fiber matrix. The result is a skin of monumental density with zero synthetic coatings.',
    gauge: '2.2 mm ± 0.1 mm',
    density: '0.94 g/cm³',
    tensile: '24.8 MPa (Longitudinal)',
    finish: 'Natural matte wax saturation, open pore',
    image: '/images/frame-jacket-grain.jpg',
    macroZoom: '320x microscopic fiber alignment'
  },
  {
    id: 'steel',
    number: '02',
    name: 'COLD-ROLLED STEEL',
    subtitle: 'LOAD-BEARING HARDWARE / GRADE 316',
    description: 'Austenitic chromium-nickel stainless steel cold-worked to elevate yield strength. Components are CNC-milled to 0.05mm tolerances, vapor-degreased, and finished with a dark charcoal blackening bath that resists mechanical abrasion.',
    gauge: 'Solid bar & sheet (3.0 – 6.0 mm)',
    density: '8.00 g/cm³',
    tensile: '620 MPa (Yield: 290 MPa)',
    finish: 'Micro-bead blasted, chemical charcoal conversion',
    image: '/images/mat-steel.jpg',
    macroZoom: '180x crystalline grain boundaries'
  },
  {
    id: 'wool',
    number: '03',
    name: 'COMPACT MELTON WOOL',
    subtitle: 'ACOUSTIC SHIELD / 840 GSM',
    description: 'Spun from select Australian crossbred fleece, woven into a dense twill and felted under intense hydraulic heat and friction. Creates an impenetrable architectural drape that holds perpendicular silhouettes against wind shear.',
    gauge: '3.4 mm compressed caliper',
    density: '840 grams / square meter',
    tensile: 'High shear resistance / zero bias stretch',
    finish: 'Sheared matte nap, water-repellent lanolin base',
    image: '/images/mat-wool.jpg',
    macroZoom: '500x interlocked wool cuticle matrix'
  },
  {
    id: 'rubber',
    number: '04',
    name: 'VULCANIZED COMPOUND',
    subtitle: 'FOUNDATION INTERFACE / SHORE 70A',
    description: 'Custom rubber formulation engineered in partnership with industrial molding specialists. Features high tear endurance, sub-zero flexibility, and non-marking carbon matrix to cushion heel-strike vibration.',
    gauge: '12 mm lug base / 55 mm total stack',
    density: '1.18 g/cm³',
    tensile: '18.2 MPa (Shore 70A Durometer)',
    finish: 'Molded matte geometric bevels',
    image: '/images/mat-rubber.jpg',
    macroZoom: '250x cross-linked polymer elastomer'
  },
  {
    id: 'concrete',
    number: '05',
    name: 'REINFORCED AGGREGATE',
    subtitle: 'SPATIAL CONTEXT / MONOLITH 42',
    description: 'The architectural benchmark for the collection. Poured formwork concrete exhibiting wooden grain relief, mineral coldness, and raw mass. The garments are engineered to coexist with this brutalist urban topography.',
    gauge: 'Compressive datum',
    density: '2,400 kg/m³',
    tensile: 'Compression limit: 45 MPa',
    finish: 'Board-formed raw mineral face',
    image: '/images/mat-concrete.jpg',
    macroZoom: '100x mineral aggregate crystallization'
  }
];

export const RUNWAY_LOOKS: RunwayLook[] = [
  {
    lookNumber: '01',
    title: 'LOOK 01 / CANTILEVER AXIS',
    pieces: 'FRAME JACKET 01 + SHEAR TENSION TOP + MONOLITH DERBY',
    silhouette: 'BOX SHOULDER / COLUMNAR BASE',
    timeCode: '00:01:24',
    image: '/images/runway-horizon.jpg'
  },
  {
    lookNumber: '02',
    title: 'LOOK 02 / MONOLITH DRAPE',
    pieces: 'CANTILEVER OVERCOAT + FOUNDATION RUNWAY BOOT',
    silhouette: 'MONOLITHIC RECTANGLE / EXTENDED STATURE',
    timeCode: '00:02:18',
    image: '/images/hero-monolith.jpg'
  },
  {
    lookNumber: '03',
    title: 'LOOK 03 / RADIAL COMPRESSION',
    pieces: 'COMPRESSION PARKA + TENSION HARNESS 02 + MONOLITH DERBY',
    silhouette: 'CINCHED THORAX / VOLUMETRIC COLLAR',
    timeCode: '00:03:45',
    image: '/images/campaign-monolith.jpg'
  },
  {
    lookNumber: '04',
    title: 'LOOK 04 / RIGID CHEST',
    pieces: 'SEAM-BONDED VEST + LOAD TURTLENECK + STRUCTURAL TROUSER',
    silhouette: 'HARNESSED ANTERIOR / SLENDER SPINE',
    timeCode: '00:05:02',
    image: '/images/vest.jpg'
  },
  {
    lookNumber: '05',
    title: 'LOOK 05 / CANTILEVER ASYMMETRY',
    pieces: 'L26-J03 ASYMMETRIC SHELL + LOAD TOTE 01',
    silhouette: 'DIAGONAL SEAM TORQUE',
    timeCode: '00:06:33',
    image: '/images/runway-monolith.jpg'
  },
  {
    lookNumber: '06',
    title: 'LOOK 06 / EXPOSURE PROFILE',
    pieces: 'FRAME JACKET 01 (RAW INVERTED) + FOUNDATION BOOT',
    silhouette: 'CANOPY SHOULDER / EXPOSED HARDWARE',
    timeCode: '00:08:14',
    image: '/images/manifesto-stair.jpg'
  },
  {
    lookNumber: '07',
    title: 'LOOK 07 / REINFORCED SHEATH',
    pieces: 'SHEAR TENSION KNIT 02 + CHISELED PLATFORM',
    silhouette: 'SKIN-TIGHT LATERAL COMPRESSION',
    timeCode: '00:09:50',
    image: '/images/knit.jpg'
  },
  {
    lookNumber: '08',
    title: 'LOOK 08 / LOAD CARRIER FINALE',
    pieces: 'CANTILEVER OVERCOAT II + LOAD TOTE 01 + TENSION HARNESS',
    silhouette: 'MAXIMUM GRAVITATIONAL ANCHOR',
    timeCode: '00:11:05',
    image: '/images/parka.jpg'
  }
];
