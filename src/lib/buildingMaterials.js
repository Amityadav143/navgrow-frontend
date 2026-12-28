/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * Building materials sold on quotation (RFQ only). Mirrors the rows seeded by
 * V32__quote_only_building_materials.sql so the shop, prerender and sitemap
 * still list them when the API can't be reached. These carry no price:
 * quoteOnly items show "Price on request" and are enquired about, never bought.
 */
export const BUILDING_MATERIALS = [
  {
    "id": 901,
    "slug": "ready-mix-concrete-rmc",
    "cat": "Building Materials",
    "name": "Ready-Mix Concrete (RMC)",
    "hsn": "38245010",
    "gstRate": 18,
    "tagline": "Site-ready concrete, batched to your grade.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/ready-mix-concrete.jpg",
    "images": [
      "/images/materials/ready-mix-concrete.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-001",
    "summary": "Plant-batched ready-mix concrete from M10 to M40, delivered by transit mixer with pump or chute placement. Priced per cubic metre for your grade, quantity and site.",
    "features": [
      "Grades M10 to M40, batched to a documented mix design",
      "Transit-mixer delivery, with boom or line pump on request",
      "OPC or PPC based mixes; retarders for long hauls and hot weather",
      "Delivery challan with grade, quantity and batching time for every truck",
      "Cube test reports on request for structural pours"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 4926:2003 (ready-mixed concrete), IS 456:2000"
      },
      {
        "label": "Grades",
        "value": "M10, M15, M20, M25, M30, M35, M40"
      },
      {
        "label": "Placement",
        "value": "Pump or chute"
      },
      {
        "label": "Minimum order",
        "value": "6 m³ per pour (one transit mixer)"
      },
      {
        "label": "Unit",
        "value": "Cubic metre (m³)"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Each truck carries a delivery challan with grade and batching time. Cube test reports and the mix design are shared on request.",
    "applications": [
      "Slabs, beams, columns and foundations",
      "Industrial floors and pavements",
      "Railway platforms, culverts and retaining walls",
      "Commercial and residential towers"
    ],
    "benefits": [
      "Uniform strength across the whole pour — no hand-mixing variation",
      "Faster slabs and columns with fewer workers on site",
      "Less cement, sand and aggregate wastage and storage on site"
    ],
    "description": "Ready-mix concrete removes the guesswork of site mixing: cement, aggregates, water and admixtures are weighed and batched at the plant to the mix design for your grade, then delivered in transit mixers that keep the concrete agitated on the way. You get consistent strength from the first truck to the last, faster pours and a cleaner site. Tell us the grade, quantity, pour date and whether you need a pump, and we will quote the delivered rate for your site.",
    "unitLabel": "m³",
    "minOrderQty": 6,
    "quoteOnly": true,
    "quoteOptions": "Grade: M10, M15, M20, M25, M30, M35, M40\nPlacement: Pump, Chute (direct)\nCement: OPC, PPC"
  },
  {
    "id": 902,
    "slug": "aac-blocks",
    "cat": "Building Materials",
    "name": "AAC Blocks (Autoclaved Aerated Concrete)",
    "hsn": "6815",
    "gstRate": 12,
    "tagline": "Light, strong walls that go up faster.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/aac-blocks.jpg",
    "images": [
      "/images/materials/aac-blocks.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-002",
    "summary": "Lightweight AAC blocks in 75 to 230 mm thickness for load-bearing and partition walls. Priced per cubic metre, delivered to your site.",
    "features": [
      "Standard face size 600 × 200 mm in 75, 100, 125, 150, 200 and 230 mm thickness",
      "Dry density about 550–650 kg/m³ — roughly a third of clay brick",
      "Thermal and sound insulation from the closed-cell structure",
      "Fire resistant and pest proof",
      "Laid with thin-bed block jointing mortar"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 2185 (Part 3):1984"
      },
      {
        "label": "Face size",
        "value": "600 × 200 mm"
      },
      {
        "label": "Thickness",
        "value": "75 / 100 / 125 / 150 / 200 / 230 mm"
      },
      {
        "label": "Dry density",
        "value": "550–650 kg/m³"
      },
      {
        "label": "Minimum order",
        "value": "5 m³"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Supplied with the manufacturer's test certificate for density and compressive strength.",
    "applications": [
      "Partition and external walls in RCC frame buildings",
      "Residential and commercial projects",
      "Industrial sheds and boundary walls",
      "Railway station and staff-quarter buildings"
    ],
    "benefits": [
      "Faster masonry with fewer joints and less mortar",
      "Lower dead load can reduce steel and concrete in the frame",
      "Cooler interiors and lower air-conditioning cost"
    ],
    "description": "AAC blocks weigh about a third of clay bricks, so walls go up faster, need less mortar and put less dead load on the structure. Their cellular structure also insulates against heat and sound, keeping buildings cooler in summer. One 600 × 200 mm block replaces roughly eight to nine standard bricks, which saves labour and joints. Choose the thickness and quantity and we'll quote the delivered price per cubic metre.",
    "unitLabel": "m³",
    "minOrderQty": 5,
    "quoteOnly": true,
    "quoteOptions": "Thickness: 75 mm, 100 mm, 125 mm, 150 mm, 200 mm, 230 mm\nJointing mortar: Required, Not required"
  },
  {
    "id": 903,
    "slug": "fly-ash-bricks",
    "cat": "Building Materials",
    "name": "Fly Ash Bricks",
    "hsn": "6815",
    "gstRate": 12,
    "tagline": "Uniform, eco-friendly bricks for strong masonry.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/fly-ash-bricks.jpg",
    "images": [
      "/images/materials/fly-ash-bricks.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-003",
    "summary": "Machine-pressed fly ash bricks of uniform size and strength, supplied by the truckload. Priced per brick for your quantity and delivery location.",
    "features": [
      "Standard size 230 × 110 × 75 mm (other sizes on request)",
      "Compressive strength classes from 7.5 to 12.5 N/mm²",
      "Uniform shape for thin, even joints",
      "Lower water absorption than many clay bricks"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 12894:2002"
      },
      {
        "label": "Size",
        "value": "230 × 110 × 75 mm"
      },
      {
        "label": "Strength",
        "value": "7.5 / 10 / 12.5 N/mm²"
      },
      {
        "label": "Minimum order",
        "value": "2,000 bricks"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Strength test results from the plant are shared with the quotation on request.",
    "applications": [
      "Load-bearing and partition walls",
      "Compound and boundary walls",
      "Low-rise residential and industrial buildings"
    ],
    "benefits": [
      "Less mortar and plaster thanks to uniform faces",
      "Recycles fly ash instead of fertile topsoil",
      "Consistent quality truck after truck"
    ],
    "description": "Fly ash bricks are pressed from fly ash, sand and lime or cement, so every brick has the same size, sharp edges and smooth faces. That means thinner, more even mortar joints and less plaster. They absorb less water than many clay bricks and recycle an industrial by-product instead of topsoil. Tell us the strength class and quantity and we'll quote the delivered price.",
    "unitLabel": "piece",
    "minOrderQty": 2000,
    "quoteOnly": true,
    "quoteOptions": "Size: 230 × 110 × 75 mm, 230 × 100 × 75 mm\nStrength: 7.5 N/mm², 10 N/mm², 12.5 N/mm²"
  },
  {
    "id": 904,
    "slug": "red-clay-bricks",
    "cat": "Building Materials",
    "name": "Red Clay Bricks",
    "hsn": "69041000",
    "gstRate": 12,
    "tagline": "Kiln-fired bricks, sorted by class.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/red-clay-bricks.jpg",
    "images": [
      "/images/materials/red-clay-bricks.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-004",
    "summary": "Traditional kiln-fired red clay bricks in first and second class, supplied by the truckload to sites across North Bengal. Priced per brick for your quantity and location.",
    "features": [
      "First-class and second-class bricks, sorted at the kiln",
      "Traditional size 9″ × 4½″ × 3″; modular sizes on request",
      "Even burning and a metallic ring for first class",
      "Truckload supply with unloading on request"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 1077:1992"
      },
      {
        "label": "Size",
        "value": "230 × 110 × 70 mm (9″ × 4½″ × 3″)"
      },
      {
        "label": "Classes",
        "value": "First class, second class, picket"
      },
      {
        "label": "Minimum order",
        "value": "3,000 bricks"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Bricks are inspected and sorted by class before loading. Broken bricks above the agreed allowance are replaced.",
    "applications": [
      "Load-bearing walls and foundations",
      "Boundary and compound walls",
      "Brick soling and paving"
    ],
    "benefits": [
      "Familiar material every mason knows",
      "Good thermal mass for walls",
      "Flexible quantities for small and large sites"
    ],
    "description": "Burnt clay bricks remain the everyday choice for walls, foundations and boundary work. We supply sorted first-class bricks with even burning, sharp edges and a clear ring when struck, as well as second-class bricks for foundations and filling. Prices move with the season and kiln stocks, so tell us the class, quantity and delivery location and we'll confirm today's delivered rate.",
    "unitLabel": "piece",
    "minOrderQty": 3000,
    "quoteOnly": true,
    "quoteOptions": "Class: First class, Second class, Picket (over-burnt)\nSize: 9″ × 4½″ × 3″, 190 × 90 × 90 mm (modular)"
  },
  {
    "id": 905,
    "slug": "river-sand-m-sand",
    "cat": "Building Materials",
    "name": "Sand — River Sand & M-Sand",
    "hsn": "2505",
    "gstRate": 5,
    "tagline": "Graded sand for concrete, masonry and plaster.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/sand.jpg",
    "images": [
      "/images/materials/sand.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-005",
    "summary": "Coarse river sand, fine plaster sand and manufactured sand (M-sand), delivered by the truckload. Priced per cubic foot for your grade and site.",
    "features": [
      "Coarse sand for concrete and masonry; fine sand for plaster",
      "M-sand: crushed, washed and graded for consistent quality",
      "Silt content checked before dispatch",
      "Truck loads of 100 to 400 cft"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 383:2016 (fine aggregate), IS 1542:1992 (plaster sand)"
      },
      {
        "label": "Types",
        "value": "River sand (coarse / fine), M-sand, P-sand"
      },
      {
        "label": "Unit",
        "value": "Cubic foot (cft)"
      },
      {
        "label": "Minimum order",
        "value": "100 cft"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Each load is checked for silt and grading before dispatch; sieve test results are available for project supplies.",
    "applications": [
      "RCC and PCC work",
      "Brick and block masonry",
      "Internal and external plaster"
    ],
    "benefits": [
      "Stronger concrete from properly graded sand",
      "Smoother plaster with fewer shrinkage cracks",
      "Reliable supply in all seasons with M-sand"
    ],
    "description": "The right sand makes or breaks concrete and plaster. Coarse sand with the right grading gives dense, strong concrete; fine, clean sand gives smooth plaster without cracks. Manufactured sand (M-sand) is crushed from hard rock, so its grading is consistent and it carries no silt or organic matter. Tell us the use, quantity and truck size and we'll quote the delivered rate.",
    "unitLabel": "cft",
    "minOrderQty": 100,
    "quoteOnly": true,
    "quoteOptions": "Type: Coarse river sand (concrete), Fine sand (plaster), M-sand (manufactured), P-sand (plaster)\nTruck size: 100 cft, 200 cft, 400 cft"
  },
  {
    "id": 906,
    "slug": "stone-aggregates-chips",
    "cat": "Building Materials",
    "name": "Stone Aggregates & Chips",
    "hsn": "2517",
    "gstRate": 5,
    "tagline": "Crushed stone in every size, from grit to ballast.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/stone-aggregates.jpg",
    "images": [
      "/images/materials/stone-aggregates.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-006",
    "summary": "Crushed stone aggregates from 6 mm grit to 40 mm, plus 65 mm track ballast, delivered by the truckload. Priced per cubic foot for the size and quantity you need.",
    "features": [
      "Single sizes: 6 mm grit, 10 mm, 12 mm, 20 mm, 40 mm",
      "65 mm machine-crushed track ballast",
      "Cubical, angular stone for good interlock",
      "Washed on request for low dust and silt"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 383:2016 (coarse aggregate); IRS GE-1 for track ballast"
      },
      {
        "label": "Sizes",
        "value": "6, 10, 12, 20, 40 mm; 65 mm ballast"
      },
      {
        "label": "Unit",
        "value": "Cubic foot (cft)"
      },
      {
        "label": "Minimum order",
        "value": "100 cft"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Sieve analysis and flakiness results are available for project and railway supplies.",
    "applications": [
      "RCC and PCC concrete",
      "Road base, WMM and bituminous work",
      "Railway track ballast and formation",
      "Drainage and filter layers"
    ],
    "benefits": [
      "Stronger, denser concrete with well-graded aggregate",
      "Fewer voids means less cement",
      "One supplier for building, road and track work"
    ],
    "description": "Aggregates make up most of the volume of concrete, so their size, shape and cleanliness decide its strength. We supply cubical, crushed stone in single sizes for concrete and road work, and machine-crushed ballast for railway track. Tell us the size, quantity and delivery point and we'll quote the delivered rate.",
    "unitLabel": "cft",
    "minOrderQty": 100,
    "quoteOnly": true,
    "quoteOptions": "Size: 6 mm (grit), 10 mm, 12 mm, 20 mm, 40 mm, 65 mm (ballast)\nWashing: Washed, Unwashed"
  },
  {
    "id": 907,
    "slug": "structural-steel-sections",
    "cat": "Building Materials",
    "name": "Structural Steel — Angles, Channels, Beams & Plates",
    "hsn": "7216",
    "gstRate": 18,
    "tagline": "IS 2062 sections for sheds, frames and fabrication.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/structural-steel.jpg",
    "images": [
      "/images/materials/structural-steel.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-007",
    "summary": "Hot-rolled structural steel to IS 2062 — angles, channels, beams, flats and plates in E250 and E350 grades. Priced per tonne for your sizes and quantity, cut to length on request.",
    "features": [
      "Angles (ISA), channels (ISMC), beams (ISMB / NPB), flats, plates and chequered plates",
      "Grades E250 (Fe 410) and E350 to IS 2062",
      "Standard lengths or cut to size",
      "Mill test certificate with every supply"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 2062:2011"
      },
      {
        "label": "Grades",
        "value": "E250, E350"
      },
      {
        "label": "Sections",
        "value": "ISA, ISMC, ISMB/NPB, flats, plates, chequered plates"
      },
      {
        "label": "Unit",
        "value": "Tonne"
      },
      {
        "label": "Minimum order",
        "value": "1 tonne"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Supplied with the mill test certificate (chemical and mechanical properties) for each heat.",
    "applications": [
      "Industrial sheds and warehouses",
      "Platform shelters and foot-over-bridges",
      "Machine frames, racks and supports",
      "Mezzanine floors and staircases"
    ],
    "benefits": [
      "One quote for your whole section list",
      "Traceable steel with test certificates",
      "Cut-to-size supply cuts fabrication waste"
    ],
    "description": "Structural sections are the backbone of sheds, platforms, foot-over-bridges and equipment frames. We supply hot-rolled angles, channels, joists, flats, plates and chequered plates to IS 2062 from primary and secondary mills, with mill test certificates. Send your section list or BOQ and we'll quote by the tonne, including cutting and delivery.",
    "unitLabel": "tonne",
    "minOrderQty": 1,
    "quoteOnly": true,
    "quoteOptions": "Section: Angle (ISA), Channel (ISMC), Beam (ISMB/NPB), Flat, Plate, Chequered plate\nGrade: E250, E350\nLength: Standard length, Cut to size"
  },
  {
    "id": 908,
    "slug": "colour-coated-roofing-sheets",
    "cat": "Building Materials",
    "name": "Colour-Coated Roofing Sheets",
    "hsn": "7210",
    "gstRate": 18,
    "tagline": "Pre-painted steel roofing, cut to your lengths.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/roofing-sheets.jpg",
    "images": [
      "/images/materials/roofing-sheets.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-008",
    "summary": "Pre-painted galvanised and galvalume roofing sheets in trapezoidal, corrugated and tile profiles, cut to length with matching ridges and fasteners. Priced per square foot.",
    "features": [
      "Thickness 0.35 to 0.50 mm (total coated thickness)",
      "Trapezoidal, corrugated and tile profiles",
      "Galvanised or galvalume base with baked polyester paint",
      "Cut to length, with ridges, flashings and self-drilling screws"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 14246 (pre-painted galvanised), IS 15965 (pre-painted galvalume)"
      },
      {
        "label": "Thickness",
        "value": "0.35 / 0.40 / 0.45 / 0.50 mm TCT"
      },
      {
        "label": "Profiles",
        "value": "Trapezoidal, corrugated, tile"
      },
      {
        "label": "Unit",
        "value": "Square foot"
      },
      {
        "label": "Minimum order",
        "value": "500 sq ft"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Paint and coating warranty as per the mill's terms for the chosen grade; details are given with your quotation.",
    "applications": [
      "Industrial sheds and warehouses",
      "Platform and parking shelters",
      "Residential roofs and extensions",
      "Cladding and partition walls"
    ],
    "benefits": [
      "Fast installation with long, cut-to-size sheets",
      "Corrosion and fade resistant in heavy rain",
      "Complete roofing kit from one supplier"
    ],
    "description": "Colour-coated sheets give sheds, factories and homes a durable, weather-tight roof that goes up quickly. The zinc or aluminium-zinc coating protects the steel and the baked paint layer resists fading and corrosion in the monsoon. Tell us the thickness, profile, colour and your cutting list, and we'll quote sheets, ridges, flashings and fasteners together.",
    "unitLabel": "sq ft",
    "minOrderQty": 500,
    "quoteOnly": true,
    "quoteOptions": "Thickness: 0.35 mm, 0.40 mm, 0.45 mm, 0.50 mm\nProfile: Trapezoidal, Corrugated, Tile\nColour: Brick red, Blue, Green, Off-white, Grey"
  },
  {
    "id": 909,
    "slug": "concrete-paver-blocks",
    "cat": "Building Materials",
    "name": "Concrete Paver Blocks",
    "hsn": "6810",
    "gstRate": 18,
    "tagline": "Interlocking pavers for drives, yards and platforms.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/paver-blocks.jpg",
    "images": [
      "/images/materials/paver-blocks.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-009",
    "summary": "Precast interlocking concrete paver blocks in 60, 80 and 100 mm thickness for footpaths, driveways and heavy-duty yards. Priced per square foot, laid or supply-only.",
    "features": [
      "60 mm for footpaths, 80 mm for driveways, 100 mm for heavy traffic",
      "Zig-zag, I-shape, rectangular and hexagonal shapes",
      "Grey, red and yellow colours",
      "Kerb stones and edge restraints available"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 15658:2021"
      },
      {
        "label": "Thickness",
        "value": "60 / 80 / 100 mm"
      },
      {
        "label": "Concrete grade",
        "value": "M30 to M50 depending on thickness"
      },
      {
        "label": "Unit",
        "value": "Square foot"
      },
      {
        "label": "Minimum order",
        "value": "500 sq ft"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Compressive strength test results from the plant are available on request.",
    "applications": [
      "Driveways, parking and footpaths",
      "Factory and warehouse yards",
      "Railway station circulating areas and platforms",
      "Campus and township roads"
    ],
    "benefits": [
      "Carries vehicle loads without cracking",
      "Lift and relay for repairs — no breaking",
      "Permeable joints reduce water-logging"
    ],
    "description": "Interlocking pavers spread loads across the whole surface, so they carry vehicles without cracking like a slab can. They are quick to lay, easy to lift and relay for underground repairs, and let some rainwater soak through the joints. Choose the thickness for your traffic, a shape and colour, and we'll quote supply or supply-and-lay per square foot.",
    "unitLabel": "sq ft",
    "minOrderQty": 500,
    "quoteOnly": true,
    "quoteOptions": "Thickness: 60 mm, 80 mm, 100 mm\nShape: Zig-zag, I-shape, Rectangular, Hexagonal\nColour: Grey, Red, Yellow\nScope: Supply only, Supply and lay"
  },
  {
    "id": 910,
    "slug": "rcc-hume-pipes",
    "cat": "Building Materials",
    "name": "RCC Hume Pipes",
    "hsn": "6810",
    "gstRate": 18,
    "tagline": "Precast concrete pipes for drains and culverts.",
    "price": 0,
    "mrp": 0,
    "rating": 0,
    "reviews": 0,
    "badge": "",
    "image": "/images/materials/hume-pipes.jpg",
    "images": [
      "/images/materials/hume-pipes.jpg"
    ],
    "inStock": false,
    "stockQty": 0,
    "sku": "NGP-BM-010",
    "summary": "Reinforced concrete (hume) pipes from 300 to 1200 mm diameter in NP2, NP3 and NP4 classes for drains, culverts and cross-drainage. Priced per running metre.",
    "features": [
      "Diameters from 300 mm to 1200 mm",
      "Load classes NP2, NP3 and NP4",
      "Collar or spigot-and-socket joints",
      "Spun, reinforced concrete for dense, durable walls"
    ],
    "specs": [
      {
        "label": "Standard",
        "value": "IS 458:2003"
      },
      {
        "label": "Diameter",
        "value": "300 / 450 / 600 / 900 / 1200 mm"
      },
      {
        "label": "Class",
        "value": "NP2, NP3, NP4"
      },
      {
        "label": "Unit",
        "value": "Running metre"
      },
      {
        "label": "Minimum order",
        "value": "10 metres"
      },
      {
        "label": "GST",
        "value": "As applicable; shown in your quotation"
      }
    ],
    "warranty": "Supplied with the manufacturer's test certificate for the pipe class.",
    "applications": [
      "Road and railway culverts",
      "Storm-water and sewer lines",
      "Cross-drainage and irrigation works"
    ],
    "benefits": [
      "Quick to lay compared with cast-in-place drains",
      "Class chosen to the load above the pipe",
      "Long service life with low maintenance"
    ],
    "description": "Spun RCC pipes are the standard for storm-water drains, road crossings and railway culverts. The load class is chosen for the cover and traffic above: NP2 for light loads, NP3 and NP4 for roads and railway crossings. Tell us the diameter, class, joint type and the length of your run and we'll quote supply to site, with laying support on request.",
    "unitLabel": "metre",
    "minOrderQty": 10,
    "quoteOnly": true,
    "quoteOptions": "Diameter: 300 mm, 450 mm, 600 mm, 900 mm, 1200 mm\nClass: NP2, NP3, NP4\nJoint: Collar, Spigot and socket"
  }
];

export default BUILDING_MATERIALS;
