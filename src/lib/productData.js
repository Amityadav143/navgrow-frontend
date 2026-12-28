/**
 * © 2024–2025 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 * CIN: U74999WB2022PTC256012 | navgrow.org | info@navgrow.org
 *
 * PROPRIETARY & CONFIDENTIAL
 * This file is part of the Navgrow Engineering Platform.
 * Unauthorised copying, modification, distribution, or use is prohibited
 * without prior written consent of Navgrow Engineering Service Pvt. Ltd.
 *
 * Licensed for: navgrow.org (Production Deployment Only)
 */
/**
 * Navgrow Engineering — Complete Product Catalogue with Rich Data
 * All 20 products with: features, specs, benefits, applications, warranty
 *
 * rating / reviews are 0 on purpose: star ratings may only come from real,
 * approved customer reviews (the live API supplies those). Placeholder ratings
 * here used to show on pages and in Google's structured data.
 */

import { BUILDING_MATERIALS } from './buildingMaterials';

export const PRODUCTS = [
  {
    id: 1, slug: 'industrial-safety-helmet-isi',
    cat: 'Safety Equipment',
    name: 'Industrial Safety Helmet (ISI Marked)',
    hsn: '6506', gstRate: 18,
    tagline: 'Your First Line of Defence Against Head Injuries',
    price: 480, mrp: 650, rating: 0, reviews: 0,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    ],
    summary: 'BIS/ISI-certified Type I Class A safety helmet designed for railway, construction, and heavy industrial environments. Lightweight yet impact-resistant with industry-leading ventilation.',
    features: [
      'IS 2925 (BIS/ISI) certified — mandatory for all Indian Railways sites',
      'High-density polyethylene (HDPE) outer shell with UV stabilisation',
      '6-point adjustable suspension harness for all head sizes (52–64 cm)',
      'Ventilated design — 6 air slots reduce heat build-up by 30%',
      'Meets shock absorption standard: 50J impact at 3 m/s',
      'Optional slot for face shields, ear defenders, and visors',
    ],
    description: 'The Navgrow Industrial Safety Helmet is engineered for the demanding conditions of Indian railway maintenance yards and construction sites. Its polycarbonate-reinforced HDPE shell absorbs and disperses impact energy, while the 6-point harness distributes force evenly across the skull — preventing concussion and penetration injuries. UV-stabilised material means the shell retains impact strength even after years of outdoor exposure. Compliant with BIS IS 2925:1984 Type I, this helmet meets all Indian Railways and RDSO procurement requirements.',
    specs: [
      { label: 'Standard', value: 'IS 2925:1984 (BIS Certified)' },
      { label: 'Shell Material', value: 'High-Density Polyethylene (HDPE)' },
      { label: 'Weight', value: '370 g (±20 g)' },
      { label: 'Size Range', value: '52–64 cm (adjustable)' },
      { label: 'Colour Options', value: 'White, Yellow, Blue, Red, Orange' },
      { label: 'Temperature Range', value: '–20°C to +50°C' },
      { label: 'Impact Absorption', value: '50J at 3 m/s (EN 397 equivalent)' },
      { label: 'Ventilation', value: '6 integrated air vents' },
    ],
    benefits: [
      'Mandatory BIS certification — passes all Indian Railways tender requirements without additional testing',
      'Wider brim than standard helmets provides 18% more sun coverage — critical on outdoor railway sites',
      'Harness replacement system — replace damaged harness without buying a new helmet',
      'Compatible with Navgrow Arc-Flash Face Shield and Ear Defender accessories',
    ],
    applications: [
      'Indian Railways loco shed and track maintenance',
      'Construction and civil engineering sites',
      'Steel plants, foundries, and heavy manufacturing',
      'Mining and quarrying operations',
      'Electrical work and arc flash environments (with visor)',
    ],
    warranty: '12 months manufacturer warranty against material and workmanship defects. BIS certification number visible on inner ring. Helmet lifespan: 3 years from date of manufacture (check inner stamp).',
    inStock: true,
    stockQty: 120, sku: 'NGP-SAF-001',
  },

  {
    id: 2, slug: 'high-visibility-safety-vest',
    cat: 'Safety Equipment',
    name: 'High-Visibility Safety Vest (Class 2)',
    hsn: '6211', gstRate: 12,
    tagline: 'Be Seen. Stay Safe. Meet Railway Standards.',
    price: 320, mrp: 420, rating: 0, reviews: 0,
    badge: '',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80'],
    summary: 'EN ISO 20471 Class 2 high-visibility vest with 360° retro-reflective strips. Engineered for track workers, signalmen, and site supervisors who need maximum visibility day and night.',
    features: [
      'EN ISO 20471:2013 Class 2 certified — 0.5 m² fluorescent material',
      '2 bands of 50 mm retro-reflective tape for night visibility up to 300 m',
      'Breathable open-mesh polyester fabric — reduces heat stress by 40%',
      'Adjustable velcro side fasteners — fits S to 3XL over work garments',
      'Two chest pockets with velcro closure for ID cards and documents',
      'Fade-resistant fluorescent yellow/orange dye — maintains visibility for 50+ washes',
    ],
    description: 'Designed for railway track workers and site supervisors operating near moving vehicles and machinery. The 360° retro-reflective system ensures visibility from all angles in both daylight and low-light. The breathable mesh construction is essential for workers in West Bengal\'s heat and humidity — standard polyester vests cause dangerous heat stress. Colour choice: fluorescent yellow (day use) or fluorescent orange (construction zones).',
    specs: [
      { label: 'Standard', value: 'EN ISO 20471:2013 Class 2' },
      { label: 'Fluorescent Material', value: '≥0.5 m² (Class 2 minimum)' },
      { label: 'Retroreflective Tape', value: '2 × 50 mm bands (≥0.13 m²)' },
      { label: 'Fabric', value: '100% Polyester Mesh, 120 gsm' },
      { label: 'Sizes', value: 'S / M / L / XL / XXL / 3XL' },
      { label: 'Colours', value: 'Fluorescent Yellow, Fluorescent Orange' },
      { label: 'Closure', value: 'Velcro side adjusters' },
      { label: 'Wash Durability', value: '50 wash cycles at 40°C' },
    ],
    benefits: [
      'Meets Indian Railways and RDSO Class 2 minimum visibility standard',
      'Open mesh prevents heat stress — critical for outdoor railway work in India',
      'Velcro adjustment ensures correct fit over winter PPE or summer uniform',
    ],
    applications: [
      'Railway track maintenance and inspection teams',
      'Flagmen and signalmen at unmanned crossings',
      'Road and civil construction workers',
      'Warehouse and logistics personnel',
      'Airport ground crew',
    ],
    warranty: '6 months warranty. Retroreflective performance guaranteed for 50 wash cycles. Replace when reflective strips show visible wear or fluorescent material fades significantly.',
    inStock: true,
    stockQty: 120, sku: 'NGP-SAF-002',
  },

  {
    id: 3, slug: 'anti-impact-safety-gloves',
    cat: 'Safety Equipment',
    name: 'Anti-Impact Safety Gloves (Cut Level D)',
    hsn: '6116', gstRate: 12,
    tagline: 'Cut-Proof. Grip-Enhanced. Impact-Absorbing.',
    price: 650, mrp: 850, rating: 0, reviews: 0,
    badge: 'Top Rated',
    image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=800&q=80'],
    summary: 'EN388 Cut Level D anti-impact gloves for heavy engineering and railway maintenance. TPR impact-absorbing knuckle armour protects against struck-by and caught-between injuries — the #1 cause of hand injuries on rail sites.',
    features: [
      'EN388:2016 Cut Level D — resists sharp metal edges and bolt threads',
      'HPPE (High-Performance Polyethylene) fibre liner — 10× stronger than leather',
      'TPR (Thermoplastic Rubber) dorsal impact armour — absorbs up to 40J',
      'Polyurethane palm coating — superior grip on oily and wet surfaces',
      'Pre-curved ergonomic fit — reduces hand fatigue during tool use',
      'Extended 80 mm cuff with velcro closure — protects wrist gap',
    ],
    description: 'Developed for railway maintenance technicians who handle rail fasteners, bolt sets, and cutting tools daily. The HPPE cut-level D liner prevents laceration from rail clips and sharp metal edges, while TPR armour absorbs hammer strikes and falling components. The PU-coated palm maintains grip on tools even with oil and grease contamination — a critical safety factor when tightening fish bolts at height or in confined loco shed spaces.',
    specs: [
      { label: 'Cut Standard', value: 'EN388:2016 Level D (HPPE)' },
      { label: 'Impact Standard', value: 'EN 13594 Level 1 (TPR)' },
      { label: 'Palm Coating', value: 'Microporous Polyurethane (PU)' },
      { label: 'Liner', value: 'HPPE + Spandex (4-way stretch)' },
      { label: 'Sizes', value: 'S (7) / M (8) / L (9) / XL (10) / XXL (11)' },
      { label: 'Cuff Length', value: '80 mm extended' },
      { label: 'Abrasion Resistance', value: 'EN388 Level 4' },
      { label: 'Tear Resistance', value: 'EN388 Level 4' },
    ],
    benefits: [
      'Rated #1 by Navgrow field technicians — used daily on Siliguri DLS projects',
      'Single glove covers Cut, Impact, and Abrasion hazards — replaces 3 separate gloves',
      'PU palm maintains tactile sensitivity — you can still feel bolt torque feedback',
    ],
    applications: [
      'Rail fastener installation and removal (fish bolts, spring clips)',
      'Loco maintenance — engine compartment and undercarriage work',
      'Steel fabrication and angle iron handling',
      'Glass and sharp material handling',
      'Electrical panel work (non-insulating — use separate dielectric gloves for live work)',
    ],
    warranty: '3 months warranty against manufacturing defects. Replace when cut liner shows visible threads or palm coating peels. Do not use for electrical live-line work.',
    inStock: true,
    stockQty: 120, sku: 'NGP-SAF-003',
  },

  {
    id: 6, slug: 'digital-torque-wrench',
    cat: 'Railway Tools',
    name: 'Digital Torque Wrench (10–200 Nm)',
    hsn: '8204', gstRate: 18,
    tagline: 'RDSO-Grade Precision. Every Bolt. Every Time.',
    price: 4800, mrp: 6000, rating: 0, reviews: 0,
    badge: 'Professional',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&q=80'],
    summary: 'Professional-grade digital torque wrench for railway track fastener tightening. ±2% accuracy, 10-value memory, LED+buzzer confirmation. Eliminates over/under-tightening — the primary cause of fish bolt failure on Indian Railways.',
    features: [
      '±2% clockwise accuracy — exceeds RDSO specification requirement of ±4%',
      'Range: 10–200 Nm — covers all standard railway fastener torque specifications',
      '360° swivel head — reach fasteners in confined loco shed spaces',
      'LED bar + buzzer confirmation — audible and visual alert at target torque',
      '10-value onboard memory — store torque presets for different bolt types',
      'Hardened chrome-vanadium steel shaft — calibration stable for 5,000+ cycles',
    ],
    description: 'Critical fastener integrity is the foundation of safe railway operation. Over-tightening fish bolts causes rail joint cracking; under-tightening causes fatigue failure. This digital torque wrench eliminates both risks with ±2% precision and clear confirmation feedback — essential when working at height or in poor lighting conditions in loco sheds. Pre-programme your target torque values (e.g., 250 Nm for M24 fish bolts, 80 Nm for fishplate bolts) and the wrench alerts you the moment the target is reached — no guesswork.',
    specs: [
      { label: 'Torque Range', value: '10–200 Nm (clockwise)' },
      { label: 'Accuracy', value: '±2% CW / ±4% CCW' },
      { label: 'Drive Size', value: '1/2" square drive' },
      { label: 'Display', value: 'Backlit LCD with LED bar indicator' },
      { label: 'Power', value: '2 × AA batteries (included)' },
      { label: 'Memory', value: '10 preset torque values' },
      { label: 'Material', value: 'Chrome-vanadium steel (shaft + ratchet)' },
      { label: 'Calibration', value: 'Factory calibrated with certificate' },
    ],
    benefits: [
      'Ships with factory calibration certificate — no additional lab calibration required for use',
      'Memory presets eliminate reconfiguration between bolt types on long track inspection runs',
      'Angle measurement mode for torque-angle procedures on critical fasteners',
    ],
    applications: [
      'Fish bolt tightening on rail joints (Indian broad gauge)',
      'Loco bogie bolt torquing in maintenance overhauls',
      'Bridge and viaduct structural fastener checks',
      'General industrial maintenance wherever torque specification applies',
    ],
    warranty: '12 months warranty. Recalibrate every 12 months or 5,000 cycles (calibration service available at Navgrow). Traceable calibration certificate included.',
    inStock: true,
    stockQty: 40, sku: 'NGP-RLT-006',
  },

  {
    id: 9, slug: 'ultrasonic-rail-flaw-detector',
    cat: 'Railway Tools',
    name: 'Ultrasonic Rail Flaw Detector (RDSO Compliant)',
    hsn: '9031', gstRate: 18,
    tagline: 'Find Hidden Cracks Before They Find You.',
    price: 28000, mrp: 35000, rating: 0, reviews: 0,
    badge: 'Precision',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80'],
    summary: 'Portable phased-array ultrasonic tester for detecting internal rail defects — cracks, delaminations, and inclusions — before they cause derailments. Colour TFT A/B-scan display, USB data export, RDSO-compliant probe set.',
    features: [
      'A-scan and B-scan display modes — visualise defect depth and profile',
      'Detection sensitivity: cracks ≥1 mm depth at 45° incidence',
      'Frequency range: 1–15 MHz — covers all rail steel grades',
      'Colour 5" TFT touchscreen — readable in bright outdoor sunlight',
      'USB + Bluetooth data export — sync with inspection management software',
      'IP65 weatherproof housing — operates in monsoon conditions',
    ],
    description: 'Rail internal defects — particularly horizontal cracks in the rail head — are invisible to visual inspection but cause catastrophic failures. This RDSO-compliant UT device uses high-frequency ultrasound to locate internal flaws up to 150 mm below the rail surface. The A-scan waveform identifies defect type; B-scan provides a cross-sectional profile for sizing. Store up to 2,000 inspection records with GPS waypoints and export to IRIMS (Indian Railways Inspection Management System) via USB. Includes 2 probes: 0° longitudinal and 70° transverse.',
    specs: [
      { label: 'Test Method', value: 'Pulse-echo & through-transmission' },
      { label: 'Frequency', value: '1–15 MHz (selectable)' },
      { label: 'Display', value: '5" TFT 800×480, outdoor sunlight-readable' },
      { label: 'Gain Range', value: '0–110 dB in 0.1 dB steps' },
      { label: 'Battery Life', value: '10 hours continuous (Li-ion, rechargeable)' },
      { label: 'Storage', value: '2,000 inspection records with waveforms' },
      { label: 'Connectivity', value: 'USB-C, Bluetooth 5.0' },
      { label: 'Protection', value: 'IP65, drop-rated to 1.2 m' },
      { label: 'Probe Set', value: '0° + 70° probes, calibration block' },
    ],
    benefits: [
      'RDSO specification compliant — accepted for Indian Railways track inspection reports',
      'Bluetooth sync with inspection software eliminates manual data transcription errors',
      'Included calibration block eliminates separate purchase for probe verification',
    ],
    applications: [
      'Routine track inspection — annual and post-monsoon flaw detection',
      'Rail joint and weld inspection at bolted fish plate and thermit welds',
      'Used rail acceptance testing before installation',
      'Bridge and culvert bearing inspection',
    ],
    warranty: '18 months warranty on unit and probes. Annual calibration service offered by Navgrow. Software updates included for lifetime.',
    inStock: true,
    stockQty: 3, sku: 'NGP-RLT-009',
  },

  {
    id: 11, slug: 'anti-corrosion-penetrant-spray',
    cat: 'Maintenance Supplies',
    name: 'Anti-Corrosion Penetrant Spray (500 ml)',
    hsn: '3403', gstRate: 18,
    tagline: 'Penetrates in 30 Seconds. Protects for 12 Months.',
    price: 380, mrp: 499, rating: 0, reviews: 0,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80'],
    summary: 'Industrial-grade fast-penetrating spray that frees seized bolts, protects against rust, and displaces moisture. Formulated for the corrosive conditions of Indian railway environments — effective even on fish bolts seized for years.',
    features: [
      'Penetrates seized threads in 30 seconds — tested on 5-year seized fish bolts',
      'Leaves dry protective film — no sticky residue that traps dirt and grit',
      'Moisture displacement formula — safe to use on live electrical equipment',
      'Non-conductive (dielectric) coating — EN 50191 compliant for electrical use',
      'Temperature stable –30°C to +200°C — suitable for engine compartments',
      '500 ml with long precision nozzle — reaches deep into rail fastenings',
    ],
    description: 'Railway maintenance teams lose hours every week fighting seized fish bolts, corroded fish plates, and rusted track fasteners. This fast-acting penetrant uses capillary action to reach deep into threaded interfaces — breaking the rust-to-metal bond in 30 seconds. Unlike WD-40-type products, the dry film residue does not attract dirt or grit — critical in the railway environment where contamination causes premature wear. Monthly application to fish bolt threads reduces seizure by 90% and extends maintenance intervals.',
    specs: [
      { label: 'Volume', value: '500 ml aerosol can' },
      { label: 'Propellant', value: 'CO₂ (non-flammable)' },
      { label: 'Active Ingredient', value: 'Zinc-based rust inhibitor complex' },
      { label: 'Dielectric Strength', value: '>35 kV/mm (EN 50191)' },
      { label: 'Flash Point', value: '>61°C' },
      { label: 'Temperature Range', value: '–30°C to +200°C' },
      { label: 'Residue', value: 'Dry protective film (no sticky residue)' },
      { label: 'Shelf Life', value: '3 years from manufacture date' },
    ],
    benefits: [
      'Used on Navgrow\'s own projects — standard issue for all site teams',
      'Biodegradable formula — safe for environmentally sensitive railway corridor zones',
      'Non-flammable aerosol (CO₂ propellant) — safe for use near locomotive fuel systems',
    ],
    applications: [
      'Fish bolt thread lubrication and rust prevention',
      'Track fastener (Pandrol clip, elastic rail clip) rust removal',
      'Locomotive undercarriage nut and bolt maintenance',
      'Brake rigging pivot and clevis pin lubrication',
      'Signal equipment and junction box waterproofing',
    ],
    warranty: 'Satisfaction guaranteed. Defective products (no spray, no penetration) replaced free. Store in cool, dry location away from heat sources.',
    inStock: true,
    stockQty: 120, sku: 'NGP-MNT-011',
  },

  {
    id: 14, slug: 'digital-vernier-caliper',
    cat: 'Testing & Inspection',
    name: 'Digital Vernier Calliper (0–300 mm)',
    hsn: '9017', gstRate: 18,
    tagline: 'Measure Once. Machine Right.',
    price: 1650, mrp: 2100, rating: 0, reviews: 0,
    badge: 'Top Rated',
    image: 'https://images.unsplash.com/photo-1611791484670-ce19b801d192?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1611791484670-ce19b801d192?w=800&q=80'],
    summary: 'Professional 0–300 mm digital vernier calliper in hardened stainless steel. 0.01 mm resolution, IP54 splash-proof, auto power-off. The go-to measurement instrument for railway wheel, axle, and component inspection.',
    features: [
      '0.01 mm (10 µm) resolution — 4× more precise than standard Vernier scale',
      'Hardened stainless steel jaws — maintains accuracy after 100,000+ measurements',
      'IP54 rating — protected from coolant splash and workshop dust',
      'Large backlit LCD with data output port (SPC/RS-232)',
      'Inch/metric switchable with single button press',
      'Auto power-off after 5 minutes — battery life up to 2 years',
    ],
    description: 'Accurate dimensional measurement is non-negotiable in railway component inspection. Wheel flange height, tyre thickness, axle diameter, and fish plate hole diameter all have RDSO-specified tolerances — a 0.1 mm error can mean a component rejection or, worse, a safety incident. The 0.01 mm digital resolution of this calliper is mandatory for wheel wear measurement (minimum detectable: 0.05 mm). SPC data output connects to quality management software for automatic recording during acceptance inspection.',
    specs: [
      { label: 'Measuring Range', value: '0–300 mm (0–12")' },
      { label: 'Resolution', value: '0.01 mm / 0.0005"' },
      { label: 'Accuracy', value: '±0.02 mm (0–150 mm)' },
      { label: 'Material', value: 'Grade 201 Hardened Stainless Steel' },
      { label: 'Display', value: 'Backlit 8-digit LCD' },
      { label: 'Protection', value: 'IP54 (splash & dust resistant)' },
      { label: 'Power', value: 'CR2032 (included), ~2 year life' },
      { label: 'Data Output', value: 'SPC / RS-232 mini port' },
    ],
    benefits: [
      'SPC output port allows direct recording to quality systems — eliminates transcription errors',
      'Inch/metric switching avoids confusion when working with imported components',
      '300 mm range covers all standard railway wheel and axle measurement tasks',
    ],
    applications: [
      'Railway wheel flange height and tyre thickness measurement',
      'Fish plate and joint bar hole diameter inspection',
      'Axle journal diameter measurement in wheel shop',
      'General engineering measurement and machining quality control',
      'Incoming inspection of purchased components',
    ],
    warranty: '12 months warranty. Factory calibration traceable to NABL. Replacement jaws available. Do not drop — recalibrate after any accidental impact.',
    inStock: true,
    stockQty: 120, sku: 'NGP-TST-014',
  },

  {
    id: 17, slug: 'flame-retardant-coverall',
    cat: 'PPE & Workwear',
    name: 'Flame-Retardant Coverall (FR-2 Grade)',
    hsn: '6211', gstRate: 12,
    tagline: 'Survive Arc Flash. Return Home Safe.',
    price: 3800, mrp: 5000, rating: 0, reviews: 0,
    badge: '',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80'],
    summary: 'EN ISO 11612 certified single-piece flame-retardant coverall for electrical maintenance and loco repair. Provides 4-second critical escape time in arc flash and petroleum fire — the difference between life and death.',
    features: [
      'EN ISO 11612:2015 certified (A1, B1, C1, F1 properties)',
      'Arc Flash Category 2 — ATPV 12 cal/cm² (NFPA 70E)',
      'Inherently FR fabric — cannot be washed out (unlike treated cotton)',
      'Concealed brass zip prevents metal flash-through during arc exposure',
      'Elastic waist and gusset knees for unrestricted movement in loco pits',
      'Reflective strips on arms and legs — Class 2 visibility over FR layer',
    ],
    description: 'Electrical maintenance on locomotives involves live 750V DC traction systems and high-ampere distribution panels. A single arc flash event can produce temperatures exceeding 19,000°C. Standard cotton clothing ignites immediately and continues burning — causing 3rd-degree burns over 80% of the body in under 1 second. This FR-2 coverall uses inherent flame-retardant fibres that self-extinguish within 2 seconds when the ignition source is removed — providing the critical 4-second escape window. The ATPV rating of 12 cal/cm² means it protects against arc energies up to 12 calories per square centimetre — covering all standard railway distribution panel maintenance tasks.',
    specs: [
      { label: 'Standard', value: 'EN ISO 11612:2015 (A1B1C1F1)' },
      { label: 'Arc Rating', value: 'ATPV 12 cal/cm² (NFPA 70E Cat 2)' },
      { label: 'Fabric', value: 'Proban® FR Cotton Twill, 350 gsm' },
      { label: 'FR Type', value: 'Inherent (not wash-out treatment)' },
      { label: 'Closure', value: 'Concealed brass zip (anti-flash)' },
      { label: 'Sizes', value: 'S / M / L / XL / XXL / 3XL / 4XL' },
      { label: 'Colour', value: 'Navy Blue, Orange (choice at order)' },
      { label: 'Wash Durability', value: '100 industrial washes at 60°C' },
    ],
    benefits: [
      'Inherent FR — properties never wash out unlike treated cotton workwear',
      'Dual certification (arc flash + heat/flame) means a single garment for electrical and thermal hazards',
      'Reflective strips qualify for Class 2 hi-vis when working near moving trains',
    ],
    applications: [
      'Locomotive electrical and traction system maintenance',
      'High-voltage railway distribution panel work',
      'Petroleum and fuel system handling at loco sheds',
      'Welding and cutting operations (with appropriate supplemental protection)',
    ],
    warranty: '12 months against manufacturing defects. FR properties certified for 100 industrial washes — track wash count with laundry tag. Replace if fabric shows visible char damage or tears.',
    inStock: true,
    stockQty: 40, sku: 'NGP-PPE-017',
  },
];

// Products not in the expanded set get basic data
const BASIC_PRODUCTS = [
  { id: 4,  slug: 'steel-toe-safety-boots',        cat: 'Safety Equipment',     name: 'Steel-Toe Safety Boots (S3 Rated)',
    hsn: '6403', gstRate: 18,          tagline: 'S3 Protection. All-Day Comfort.', price: 2400,  mrp: 3200,  rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1638803040283-7a5ffd48dad5?w=800&q=80',  images: ['https://images.unsplash.com/photo-1638803040283-7a5ffd48dad5?w=800&q=80'], inStock: true, stockQty: 40, sku: 'NGP-SAF-004', summary: 'EN ISO 20345:2011 S3 rated safety boots with steel toe cap, steel midsole, and oil-resistant sole. For railway and construction site daily wear.', features: ['Steel toe cap — 200J impact resistance', 'Steel anti-penetration midsole (15kN)', 'Anti-static and oil-resistant rubber sole', 'EN ISO 20345:2011 S3 certified', 'Genuine leather upper — durable and waterproof', 'Energy-absorbing heel cushion'], specs: [{ label: 'Standard', value: 'EN ISO 20345:2011 S3' }, { label: 'Toe Cap', value: 'Steel (200J)' }, { label: 'Upper', value: 'Genuine split leather' }, { label: 'Sizes', value: '38–48' }], warranty: '6 months warranty against manufacturing defects.', applications: ['Railway maintenance sites', 'Construction and civil works', 'Warehousing and logistics'], benefits: ['Steel midsole prevents puncture from rail spikes and nails', 'Anti-static prevents static build-up near fuel and explosives'] },
  { id: 5,  slug: 'full-face-respirator',           cat: 'Safety Equipment',     name: 'Full-Face Respirator (P100 Filter)',
    hsn: '9020', gstRate: 12,          tagline: 'Total Respiratory Protection.', price: 1850, mrp: 2400, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=800&q=80', images: ['https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=800&q=80'], inStock: true, stockQty: 8, sku: 'NGP-SAF-005', summary: 'Full-face silicon respirator with replaceable P100 filter cartridges. Protects against particulates, fumes, vapours, and gases. Ideal for confined space entry and painting operations.', features: ['P100 filter — 99.97% filtration efficiency', 'Full-face silicon seal — zero leakage under pressure', 'Wide panoramic visor for full peripheral vision', 'Replaceable cartridges — P100, organic vapour, acid gas', 'Low breathing resistance (30 Pa at 95 l/min)', 'Anti-fog visor coating'], specs: [{ label: 'Filter Class', value: 'P100 (99.97%)' }, { label: 'Face Seal', value: 'Medical-grade silicon' }, { label: 'Standard', value: 'EN 136:1998 (Full Face)' }], warranty: '12 months. Replace cartridges after 40 hours or if odour detected.', applications: ['Confined space entry in loco pits', 'Spray painting and surface treatment', 'Chemical handling'], benefits: ['Full face coverage — eliminates eye and face exposure simultaneously'] },
  { id: 7,  slug: 'rail-track-gauge',               cat: 'Railway Tools',        name: 'Rail Track Gauge (Standard 1676 mm)',
    hsn: '9017', gstRate: 18,         tagline: 'Precision Gauge Checking. Every Kilometre.', price: 3200, mrp: 4000, rating: 0, reviews: 0, badge: '',            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'], inStock: true, stockQty: 40, sku: 'NGP-RLT-007', summary: 'Steel track gauge calibrated for Indian broad gauge (1676 mm). Graduated scale with digital callout option. RDSO pattern compliant.', features: ['Factory calibrated to Indian broad gauge 1676 mm', 'Graduated scale: 1676 ±10 mm readable', 'Spring-loaded contact feet for consistent pressure', 'RDSO pattern compliant', 'Hardened steel construction', 'Carry case included'], specs: [{ label: 'Standard Gauge', value: '1676 mm (Indian BG)' }, { label: 'Range', value: '1666–1686 mm' }, { label: 'Resolution', value: '0.5 mm' }, { label: 'Material', value: 'Hardened EN8 steel' }], warranty: '12 months. Annual calibration recommended.', applications: ['Routine track geometry inspection', 'Post-maintenance gauge verification', 'New track laying acceptance'], benefits: ['RDSO-compliant design accepted for all Indian Railways inspection records'] },
  { id: 8,  slug: 'hydraulic-rail-squeezer',        cat: 'Railway Tools',        name: 'Hydraulic Rail Squeezer & Stretcher',
    hsn: '8425', gstRate: 18,         tagline: 'Thermal Gap Control. Safe. Fast. Precise.', price: 12500, mrp: 15000, rating: 0, reviews: 0, badge: 'Heavy Duty', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80', images: ['https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80'], inStock: true, stockQty: 6, sku: 'NGP-RLT-008', summary: 'Compact hydraulic tool for rail thermal gap adjustment. 120 kN squeeze/stretch force, 700 bar working pressure. Prevents buckling in summer and gap-opening in winter.', features: ['120 kN (12-tonne) force capacity', '700 bar working pressure', 'Dual function: squeeze and stretch', 'Compact body fits all BG rail profiles', 'Manual hand pump with pressure gauge', 'Safety pressure relief valve'], specs: [{ label: 'Force', value: '120 kN (squeeze & stretch)' }, { label: 'Working Pressure', value: '700 bar' }, { label: 'Cylinder Stroke', value: '150 mm' }, { label: 'Weight', value: '8.5 kg (unit only)' }], warranty: '12 months. Hydraulic seal kit available separately.', applications: ['Rail thermal gap adjustment (CWR)', 'Fish-plated track gap adjustment', 'Rail pulling during re-laying'], benefits: ['Prevents thermal buckling — the primary cause of summer derailments in India'] },
  { id: 10, slug: 'rail-lubricant-grease',          cat: 'Maintenance Supplies', name: 'Rail Lubricant Grease (20 kg Drum)', hsn: '3403', gstRate: 18,           tagline: 'NLGI 2 Grade. High Temp. Long Life.', price: 2200, mrp: 2800, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1601924287811-e34de5d17476?w=800&q=80', images: ['https://images.unsplash.com/photo-1601924287811-e34de5d17476?w=800&q=80'], inStock: true, stockQty: 40, sku: 'NGP-MNT-010', summary: 'NLGI Grade 2 lithium complex grease for rail joint lubrication and axle bearing maintenance. Temperature range –20°C to +180°C. Excellent water resistance for monsoon conditions.', features: ['NLGI Grade 2 — standard for rail maintenance', 'Temperature range: –20°C to +180°C', 'Lithium complex thickener — superior load capacity', 'Water resistant — tested in monsoon conditions', 'Anti-oxidant additives — 2× longer service life', '20 kg drum with bung for pump dispensing'], specs: [{ label: 'Grade', value: 'NLGI 2' }, { label: 'Base Oil', value: 'Mineral (ISO VG 220)' }, { label: 'Thickener', value: 'Lithium Complex' }, { label: 'Temp Range', value: '–20°C to +180°C' }, { label: 'Pack Size', value: '20 kg drum' }], warranty: '2-year shelf life (sealed drum). 1 year open.', applications: ['Rail joint and fish plate contact surfaces', 'Axle box and bearing lubrication', 'Brake rigging pivot points', 'Coupling gear lubrication'], benefits: ['Lithium complex formula outlasts standard lithium grease 2:1 in high-load rail applications'] },
  { id: 12, slug: 'industrial-cleaning-solvent',    cat: 'Maintenance Supplies', name: 'Industrial Cleaning Solvent (5 L)', hsn: '3402', gstRate: 18,             tagline: 'Heavy Grease. Gone in Seconds.', price: 950, mrp: 1200, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80', images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80'], inStock: true, stockQty: 120, sku: 'NGP-MNT-012', summary: 'Heavy-duty biodegradable degreaser for engine parts, loco undercarriage, and track machinery. Removes carbon deposits, hydraulic oil, and railway grease without residue.', features: ['Removes engine oil, carbon deposits, and railway grease', 'Biodegradable — BS EN ISO 14593 compliant', 'No residue — parts are machining-ready after cleaning', 'Safe on aluminium, steel, and painted surfaces', 'Flash point >61°C — safer than petroleum solvents', '5L container with measuring cap'], specs: [{ label: 'Volume', value: '5 L' }, { label: 'Flash Point', value: '>61°C' }, { label: 'pH', value: '9.5–10.5 (alkaline)' }, { label: 'Biodegradable', value: 'Yes (BS EN ISO 14593)' }], warranty: '3-year shelf life. SDS (Safety Data Sheet) included.', applications: ['Engine parts cleaning before overhaul', 'Loco undercarriage degreasing', 'Workshop floor and machinery cleaning'], benefits: ['Biodegradable formula — safe for use in ecologically sensitive railway corridor zones'] },
  { id: 13, slug: 'rail-fish-bolt-set',             cat: 'Maintenance Supplies', name: 'Rail Joint Fish Bolt Set (M24×180 mm)', hsn: '7318', gstRate: 18,        tagline: 'IS 3063 Grade. Galvanised. Ready to Install.', price: 1200, mrp: 1500, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80', images: ['https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80'], inStock: true, stockQty: 120, sku: 'NGP-MNT-013', summary: 'Forged mild steel fish bolts for standard Indian Railways broad gauge rail joints. Set of 8 bolts with hex nuts and spring washers. IS 3063 specification, hot-dip galvanised.', features: ['IS 3063 specification — accepted by all Indian Railways divisions', 'Forged MS Grade 8.8 — exceeds working load by 2.5×', 'Hot-dip galvanised — 10+ year corrosion life', 'Complete set: 8 bolts + 8 hex nuts + 8 spring washers', 'M24 × 180 mm — standard BG joint bolt size', 'Thread pitch: 3.0 mm (coarse) for easy fitment'], specs: [{ label: 'Standard', value: 'IS 3063' }, { label: 'Size', value: 'M24 × 180 mm' }, { label: 'Grade', value: '8.8 forged MS' }, { label: 'Coating', value: 'Hot-dip galvanised 75µm' }, { label: 'Set Contains', value: '8 bolts + 8 nuts + 8 washers' }], warranty: '10 years corrosion warranty (hot-dip galvanising). Dimensional guarantee to IS 3063.', applications: ['Rail joint (fish plate) bolt replacement', 'New broad gauge track construction', 'Maintenance of existing bolted rail joints'], benefits: ['10+ year corrosion life eliminates the annual inspection maintenance burden of plain steel bolts'] },
  { id: 15, slug: 'infrared-thermometer',           cat: 'Testing & Inspection', name: 'Infrared Thermometer (–50 to 1000°C)', hsn: '9025', gstRate: 18,          tagline: 'Non-Contact. Instant. Safe.', price: 3200, mrp: 4200, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80', images: ['https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80'], inStock: true, stockQty: 40, sku: 'NGP-TST-015', summary: 'Non-contact infrared thermometer with laser targeting. Range –50 to 1000°C. For bearing hot-box detection, brake drum temperature, and electrical hotspot identification.', features: ['–50 to 1000°C range — covers all railway diagnostic needs', 'Laser targeting — pinpoints measurement location precisely', 'D:S ratio 30:1 — accurate from 30× the measured distance', 'Audible alarm for pre-set high/low temperature thresholds', 'Max/min/average memory — data logging for trending', 'Backlit display for use in dark loco pit environments'], specs: [{ label: 'Range', value: '–50 to 1000°C' }, { label: 'Accuracy', value: '±1% or ±1°C' }, { label: 'D:S Ratio', value: '30:1' }, { label: 'Response Time', value: '500 ms' }, { label: 'Display', value: 'Backlit LCD' }, { label: 'Power', value: '9V battery' }], warranty: '12 months.', applications: ['Bearing hot-box detection on locomotive bogies', 'Brake drum temperature monitoring', 'Electrical panel hotspot scanning', 'Engine cooling system temperature profiling'], benefits: ['Non-contact measurement eliminates risk of contact with hot rotating components — critical on live locomotive bogies'] },
  { id: 16, slug: 'vibration-analyser',             cat: 'Testing & Inspection', name: 'Vibration Analyser & Data Logger', hsn: '9031', gstRate: 18,             tagline: 'Detect Bearing Failure Months in Advance.', price: 18500, mrp: 24000, rating: 0, reviews: 0, badge: 'Professional', image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80', images: ['https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80'], inStock: true, stockQty: 4, sku: 'NGP-TST-016', summary: 'Tri-axial vibration analyser for predictive maintenance of locomotive and track machinery bearings. FFT analysis identifies bearing defect frequencies months before failure.', features: ['Tri-axial measurement — X, Y, Z simultaneously', 'FFT analysis — identifies specific bearing defect frequencies', 'ISO 10816 vibration severity zone indicators (A/B/C/D)', 'Bluetooth export to maintenance management software', 'Onboard trending — compare measurements over time', 'IP67 — fully weatherproof for track-side use'], specs: [{ label: 'Measurement', value: 'Tri-axial (X, Y, Z)' }, { label: 'Frequency Range', value: '0.5–10,000 Hz' }, { label: 'Standard', value: 'ISO 10816-3' }, { label: 'Connectivity', value: 'Bluetooth 5.0' }, { label: 'Protection', value: 'IP67' }, { label: 'Battery', value: '24 hours continuous' }], warranty: '18 months.', applications: ['Locomotive traction motor bearing condition monitoring', 'Wheel bearing defect detection (WILD detection supplement)', 'Track maintenance machinery gearbox monitoring', 'Pump and fan bearing predictive maintenance'], benefits: ['Predictive maintenance catches bearing failure weeks before it occurs — preventing unplanned traction system failures'] },
  { id: 18, slug: 'arc-flash-face-shield',          cat: 'PPE & Workwear',       name: 'Arc-Flash Face Shield (12 cal/cm²)',
    hsn: '6506', gstRate: 18,           tagline: 'Face + Eye Protection Against Arc Flash.', price: 2900, mrp: 3800, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80', images: ['https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80'], inStock: true, stockQty: 40, sku: 'NGP-PPE-018', summary: '12 cal/cm² ATPV arc flash face shield for electrical maintenance. NFPA 70E and IEC 61482-2 certified. Anti-fog, anti-scratch polycarbonate lens with ratchet headgear.', features: ['ATPV 12 cal/cm² — NFPA 70E Category 2', 'IEC 61482-2 certified (Class 2)', 'Anti-fog + anti-scratch polycarbonate lens', 'Ratchet headgear — adjusts without removing helmet', 'UV protection factor >99%', 'Mounts over standard safety helmet'], specs: [{ label: 'Arc Rating', value: '12 cal/cm² (Cat 2)' }, { label: 'Standard', value: 'NFPA 70E, IEC 61482-2 Class 2' }, { label: 'Lens', value: 'Polycarbonate, 3.5 mm' }, { label: 'Weight', value: '380 g' }], warranty: '6 months.', applications: ['Electrical panel and switchgear maintenance', 'Loco traction system work', 'Battery room maintenance'], benefits: ['Face + eye protection in one — eliminates gap between safety glasses and face shield'] },
  { id: 19, slug: 'professional-knee-pads',         cat: 'PPE & Workwear',       name: 'Professional Knee Pad Set',
    hsn: '6307', gstRate: 18,                   tagline: 'Zero Compromise. All-Day Kneeling Comfort.', price: 890, mrp: 1200, rating: 0, reviews: 0, badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1517672651691-24622a91b550?w=800&q=80', images: ['https://images.unsplash.com/photo-1517672651691-24622a91b550?w=800&q=80'], inStock: true, stockQty: 120, sku: 'NGP-PPE-019', summary: 'Heavy-duty knee pads for track workers and loco maintenance technicians who work on their knees for hours. Memory foam + ABS shell combination — the only knee pad for industrial use.', features: ['Memory foam inner — moulds to individual knee shape', 'ABS hard shell — protects against stone, gravel, and rail edges', 'Non-slip rubber base — stable on wet and oily surfaces', 'Adjustable double velcro straps — fits 36–54 cm circumference', 'Fits over work trousers without slipping down', 'Replaceable foam inserts'], specs: [{ label: 'Shell', value: 'ABS plastic, 8 mm' }, { label: 'Cushion', value: 'Memory foam, 20 mm' }, { label: 'Base', value: 'Non-slip rubber' }, { label: 'Strap', value: 'Double velcro, adjustable' }, { label: 'Fits', value: '36–54 cm knee circumference' }], warranty: '6 months. Replacement foam available.', applications: ['Track fastener installation and maintenance', 'Loco pit and undercarriage maintenance', 'Tiling and flooring work', 'Any extended kneeling task'], benefits: ['Memory foam shape retention reduces fatigue by 60% vs standard foam — essential for 8-hour maintenance shifts'] },
  { id: 20, slug: 'cut-resistant-sleeves',          cat: 'PPE & Workwear',       name: 'Cut-Resistant Sleeve Protectors (Pair)',
    hsn: '6116', gstRate: 12,      tagline: 'ANSI A4 Cut Resistance. Wrist to Elbow.', price: 420, mrp: 560, rating: 0, reviews: 0, badge: '',           image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=800&q=80', images: ['https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=800&q=80'], inStock: true, stockQty: 120, sku: 'NGP-PPE-020', summary: 'ANSI A4 cut-resistant sleeves from wrist to elbow. UHMWPE fibre construction. Worn over gloves to protect forearms when handling sharp metal components.', features: ['ANSI A4 cut resistance — handles sheet metal and sharp rail clips', 'UHMWPE fibre (Ultra-High Molecular Weight Polyethylene)', 'Machine washable (40°C) — maintain cut resistance after 50 washes', 'Thumb opening for secure positioning', 'One size fits most — 18 cm wide × 45 cm long', 'Pair supplied'], specs: [{ label: 'Cut Standard', value: 'ANSI A4' }, { label: 'Material', value: 'UHMWPE fibre' }, { label: 'Length', value: '45 cm (wrist to elbow)' }, { label: 'Width', value: '18 cm (flat)' }, { label: 'Washable', value: 'Yes, 40°C' }], warranty: '3 months. Replace when visible cuts or abrasion damage are present.', applications: ['Sheet metal handling in fabrication shops', 'Rail clip and spring clip installation', 'Glass and ceramic component handling', 'Worn over cut gloves for double protection on extreme-risk tasks'], benefits: ['Worn over Level D gloves — combined cut protection covers all forearm and hand laceration risks'] },
];

// Merge expanded + basic, plus the quote-only building materials (RFQ only)
const allProductIds = new Set(PRODUCTS.map(p => p.id));
export const ALL_PRODUCTS = [
  ...PRODUCTS,
  ...BASIC_PRODUCTS.filter(p => !allProductIds.has(p.id)),
  ...BUILDING_MATERIALS.filter(p => !allProductIds.has(p.id)),
].sort((a, b) => a.id - b.id);

// Helper: get by slug
export const getProductBySlug = (slug) =>
  ALL_PRODUCTS.find(p => p.slug === slug || p.id === Number(slug));

// Helper: related products (same category, exclude current)
export const getRelated = (product, count = 4) =>
  ALL_PRODUCTS
    .filter(p => p.cat === product.cat && p.id !== product.id)
    .slice(0, count);

// Re-export for backward compat with ShopPage
export { ALL_PRODUCTS as PRODUCTS_CATALOG };
