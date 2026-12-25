export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  name: string;
  shortTag: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  whatItIs: string;
  materialsUsed: string[];
  whoItSuits: string[];
  howInstallationWorks: string[];
  whatItDoesNotDo: string[];
  maintenanceNotes: string[];
  sampleNote: string;
  faqs: FAQItem[];
}

export const servicesData: Record<string, ServiceDetail> = {
  "balcony-safety-nets": {
    slug: "balcony-safety-nets",
    name: "Balcony Safety Nets",
    shortTag: "Residential Balconies & Sit-Outs",
    metaTitle: "Balcony Safety Nets in Bengaluru | Sangeetha Safety Nets",
    metaDescription:
      "Balcony safety net measurement and installation in Bengaluru by Sangeetha Enterprises (24/7). Free site visit and 10 Years Warranty. Call +91 99720 55520.",
    headline: "Balcony Safety Nets Fitted for Bengaluru Apartments",
    summary:
      "Mesh enclosures measured to your balcony opening and fixed along the perimeter to close open gaps above or around railings.",
    image: "/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp",
    imageAlt: "Translucent balcony safety net installed across a multi-storey apartment balcony in Bengaluru",
    galleryImages: [
      {
        src: "/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp",
        alt: "Translucent balcony safety net installed across a high-rise Bengaluru apartment",
        caption: "Full-height translucent balcony netting overlooking apartment blocks",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-safety-net-railing-bengaluru.webp",
        alt: "Square HDPE safety netting anchored securely down behind black railing",
        caption: "Perimeter mesh fitted cleanly behind black metal balcony railing",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-mesh-closeup-bengaluru.webp",
        alt: "Close-up of knotted white safety net anchored cleanly along concrete edge",
        caption: "Close-up view of uniform knotted squares and tension hooks",
      },
    ],
    whatItIs:
      "Balcony safety nets are tensioned synthetic mesh screens installed from your balcony ceiling slab down to the parapet wall or floor skirting. They create a physical barrier across open apartment balconies so light and airflow pass through while helping prevent items, birds, or household members from falling through open spaces.",
    materialsUsed: [
      "UV-stabilized HDPE (High-Density Polyethylene) or nylon safety netting in standard residential gauges (samples shown on site)",
      "Braided perimeter border rope to hold steady edge tension",
      "Stainless steel hooks (SS304 grade) and masonry wall anchors suited to concrete or brick",
    ],
    whoItSuits: [
      "Apartment residents with open or wide-gap balcony railings",
      "Tenants looking for an enclosure that can be removed when vacating",
      "Families wanting a straightforward mesh barrier without changing the concrete facade",
    ],
    howInstallationWorks: [
      "We visit your home at a convenient time (available 24/7) to inspect balcony walls, ceiling slab, and railing construction.",
      "We measure the height and width of every open section and provide a clear written quote before work begins.",
      "Once approved, technicians drill anchor points along the concrete border and fit wall plugs and hooks.",
      "The border rope and net are pulled taut across the hooks and tied off cleanly, followed by a joint walkthrough and 10-year warranty documentation.",
    ],
    whatItDoesNotDo: [
      "It is not a structural climbing surface, swing support, or platform to lean heavy furniture against.",
      "It does not stop water spray during heavy sideways monsoon rain or act as an air-tight dust screen.",
      "It does not make a balcony completely unattended-safe for young children without adult supervision.",
      "It cannot be mounted directly onto weak plaster, loose wooden trims, or unreinforced glass panels without suitable backing.",
    ],
    maintenanceNotes: [
      "Rinse accumulated city dust occasionally using plain water or a gentle hose spray from inside the balcony.",
      "Visually inspect corner ropes and hooks every few months to make sure knots remain snug.",
      "Keep sharp tools, lit incense sticks, candles, and hot grills well away from synthetic mesh strands.",
    ],
    sampleNote:
      "Our technician brings physical UV-stabilized HDPE twine samples (1.0mm to 2.5mm gauges) and SS304 stainless steel anchor hooks during your free Marathahalli / Bengaluru site visit.",
    faqs: [
      {
        question: "How do I get a written quote for balcony safety nets?",
        answer:
          "We visit your home free of charge to measure the exact height and width of each balcony opening, show netting thickness samples, and share a written quote before starting any work.",
      },
      {
        question: "Do you inspect and measure the balcony before giving a final quote?",
        answer:
          "Yes. Our site visit and measurements are free, and no drilling or cutting begins until you review and approve the written quote.",
      },
      {
        question: "Will the net block sunlight or cross-ventilation?",
        answer:
          "No. Because the netting uses an open square mesh grid, air circulates freely and daylight still enters the balcony.",
      },
      {
        question: "Can the net be removed later if we move out of a rented flat?",
        answer:
          "Yes, the mesh and perimeter rope can be unhooked and taken down. Small drilled anchor holes in the concrete or masonry can be filled with regular wall putty.",
      },
    ],
  },

  "children-safety-nets": {
    slug: "children-safety-nets",
    name: "Child Safety Nets",
    shortTag: "Child-Focused Balcony & Window Barriers",
    metaTitle: "Child Safety Nets in Bengaluru | Sangeetha Safety Nets",
    metaDescription:
      "Child safety net installation for apartment balconies and open windows in Bengaluru. Free site measurement and 10 Years Warranty. Call +91 99720 55520.",
    headline: "Child Safety Nets for Apartment Balconies & Open Windows",
    summary:
      "Thicker-twine perimeter netting and closely spaced anchor points designed to enclose open balcony railings, stair gaps, and low window sills.",
    image: "/images/sangeetha/sangeetha-child-safety-nets-bengaluru.webp",
    imageAlt: "Toddler safely behind tightly laced white child safety net on residential balcony in Bengaluru",
    galleryImages: [
      {
        src: "/images/sangeetha/sangeetha-child-safety-nets-bengaluru.webp",
        alt: "Toddler behind child safety net enclosing apartment balcony opening",
        caption: "Tightly tied perimeter mesh protecting open balcony railing",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-safety-net-railing-bengaluru.webp",
        alt: "High balcony mesh secured cleanly to ceiling and parapet",
        caption: "Ceiling-to-parapet protection for multi-storey apartments",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-mesh-closeup-bengaluru.webp",
        alt: "Close-up of uniform knotted balcony net mesh",
        caption: "Consistent knotted squares with minimal edge spacing",
      },
    ],
    whatItIs:
      "Child safety nets enclose vertical openings along balconies, staircase landings, and openable windows where gaps between bars or low parapet walls pose a fall risk for children. The installation bridges open spaces from ceiling to parapet or sill.",
    materialsUsed: [
      "Thicker-gauge UV-stabilized HDPE knotted netting selected for residential child-barrier applications",
      "Close-interval perimeter tie rope to minimize gaps along side walls and railing bottoms",
      "Stainless steel wall hooks (SS304 grade) and masonry expansion anchors",
    ],
    whoItSuits: [
      "Families with toddlers and young children living in multi-storey apartments",
      "Homes with horizontal balcony railings that children might try to step on",
      "Duplex apartments with open internal staircase railings or wide window openings",
    ],
    howInstallationWorks: [
      "We inspect all openings—balconies, utility passages, staircase rails, and windows—and check whether child-accessible ledges exist.",
      "We measure exact dimensions and provide a written itemized quote for each opening before work starts.",
      "Technicians install close-pitched wall anchors into concrete beams or suitable window frames.",
      "The netting is laced tightly onto the perimeter line with minimal edge slack so small gaps along the walls are closed.",
    ],
    whatItDoesNotDo: [
      "Safety nets are a physical fall-deterrent layer and NEVER replace active adult supervision around balconies or open windows.",
      "They are not designed for children to intentionally climb, hang from, or bounce against.",
      "Standard synthetic netting can be cut with scissors or knives and should be inspected regularly.",
    ],
    maintenanceNotes: [
      "Check edge tension and bottom parapet ties monthly, especially if children play on the balcony.",
      "Avoid placing chairs, planters, or step-stools right next to the railing.",
      "Call us on +91 99720 55520 if any anchor hook loosens so it can be re-secured promptly.",
    ],
    sampleNote:
      "We bring heavy-gauge UV-stabilized HDPE cord samples and anchor hook hardware so you can verify mesh density before approving the written quote.",
    faqs: [
      {
        question: "What makes child safety nets different from basic pigeon nets?",
        answer:
          "Child safety installations generally use thicker twine gauges and tighter anchor spacing along the edges than lightweight bird-exclusion mesh. You can inspect sample cords during our visit.",
      },
      {
        question: "Can child safety nets be installed on sliding windows?",
        answer:
          "Depending on the window frame and recess depth, netting or invisible grills can be fitted on the exterior or reveal side so the sliding glass still opens and shuts normally.",
      },
      {
        question: "Are the materials rough or sharp to touch?",
        answer:
          "HDPE twine is smooth compared to bare metal wire, though children should still be discouraged from pulling or climbing on the net.",
      },
    ],
  },

  "pet-safety-nets": {
    slug: "pet-safety-nets",
    name: "Pet Safety Nets",
    shortTag: "Cats & Dogs Balcony Enclosures",
    metaTitle: "Pet Safety Nets in Bengaluru | Sangeetha Safety Nets",
    metaDescription:
      "Pet safety nets for cats and dogs in Bengaluru apartments. On-site measurement and 10 Years Warranty by Sangeetha Safety Nets. Call +91 99720 55520.",
    headline: "Pet Safety Nets for Apartment Cats & Dogs",
    summary:
      "Full floor-to-ceiling balcony and window mesh enclosures fitted to help stop cats and dogs from slipping through railings or jumping after birds.",
    image: "/images/sangeetha/sangeetha-pet-safety-nets-cats-bengaluru.webp",
    imageAlt: "Two tabby cats sitting safely inside a netted apartment window ledge in Bengaluru",
    galleryImages: [
      {
        src: "/images/sangeetha/sangeetha-pet-safety-nets-cats-bengaluru.webp",
        alt: "Two cats sitting indoors behind taut white pet safety net mesh",
        caption: "Tightly fitted pet mesh securing window and balcony ledges for cats",
      },
      {
        src: "/images/sangeetha/sangeetha-pet-invisible-grills-balcony-bengaluru.webp",
        alt: "Stainless steel vertical invisible grill cables fitted on apartment balcony",
        caption: "Stainless steel invisible grill option for heavy-chewing pets",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-mesh-closeup-bengaluru.webp",
        alt: "Close-up of square knotted netting anchored at perimeter",
        caption: "Flush wall edge lacing to avoid gaps at lower railings",
      },
    ],
    whatItIs:
      "Pet safety nets close off open apartment balconies, utility spaces, and windows with taut mesh so cats and dogs can use outdoor balconies without falling from upper floors. Unlike partial rail covers, pet netting seals the space up to the ceiling slab and down to the base.",
    materialsUsed: [
      "Heavy-duty knotted or braided HDPE netting with dense square apertures",
      "Full-perimeter border cable/rope tied tightly around bottom railings so pets cannot push underneath",
      "Stainless steel hooks and concrete wall anchors",
    ],
    whoItSuits: [
      "Cat owners whose pets jump onto balcony parapets or chase passing birds",
      "Small and medium dog owners with wide railing gaps or low balcony ledges",
      "Apartments wanting ventilated outdoor access for pets without glass enclosures",
    ],
    howInstallationWorks: [
      "During the free visit, we assess how your pet uses the balcony (jumping height, railing gaps, under-rail space).",
      "We measure all sides and bottom skirting gaps and issue a written quote before work begins.",
      "Technicians fix anchors along the top slab, side walls, and right down behind or below the railing base so small pets cannot squeeze under.",
      "The net is tensioned evenly across the entire opening and checked for edge gaps.",
    ],
    whatItDoesNotDo: [
      "Standard HDPE plastic netting is NOT chew-proof against determined dogs or cats that actively bite through plastic cords. If your pet chews aggressively, consider stainless steel invisible grills instead.",
      "No net can substitute for supervision if a pet exhibits frantic digging or biting at barriers.",
      "It does not stop mosquitoes or tiny insects because the open mesh allows airflow.",
    ],
    maintenanceNotes: [
      "Inspect lower railing edges and corners weekly for any fraying, claw marks, or bite wear.",
      "Keep pet beds and scratching posts positioned away from the outer netting wall.",
      "Wipe or rinse dust buildup with plain water; avoid harsh bleach that weakens fibers.",
    ],
    sampleNote:
      "Compare polymer pet-grade HDPE mesh samples alongside stainless steel invisible grill wire during your doorstep visit.",
    faqs: [
      {
        question: "Can a cat climb up a balcony pet net?",
        answer:
          "Cats may try to climb taut mesh if startled. Tight perimeter tensioning helps hold the barrier in place, though owners should train pets away from climbing and inspect knots regularly.",
      },
      {
        question: "What if my dog or cat tends to bite or chew cords?",
        answer:
          "Standard polymer netting can eventually be bitten through by determined chewers. During the visit, ask about our nylon-coated stainless steel invisible grills as a metallic alternative.",
      },
      {
        question: "Does the net cover the gap beneath the railing?",
        answer:
          "Yes, when measuring for small dogs or kittens, we include sealing along the base skirting or lower railing gap so pets cannot slip underneath.",
      },
    ],
  },

  "pigeon-safety-nets": {
    slug: "pigeon-safety-nets",
    name: "Pigeon Nets",
    shortTag: "Anti-Bird Balcony & Utility Enclosures",
    metaTitle: "Pigeon Safety Nets in Bengaluru | Sangeetha Safety Nets",
    metaDescription:
      "Humane pigeon safety nets for balconies, utility areas, and AC niches in Bengaluru. Free site visit and 10 Years Warranty. Call +91 99720 55520.",
    headline: "Pigeon Nets for Balconies, Utility Areas & AC Ledges",
    summary:
      "Physical mesh barriers fitted across open balconies and utility alcoves to block pigeons from landing, roosting, or nesting without harming birds.",
    image: "/images/sangeetha/sangeetha-pigeon-safety-nets-bengaluru.webp",
    imageAlt: "Green UV-stabilized pigeon net enclosing apartment balcony while birds fly safely outside",
    galleryImages: [
      {
        src: "/images/sangeetha/sangeetha-pigeon-safety-nets-bengaluru.webp",
        alt: "Green anti-bird pigeon net installed on Bengaluru apartment balcony",
        caption: "Non-lethal perimeter pigeon netting allowing daylight and breeze",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp",
        alt: "Translucent fine-mesh netting fitted across residential high-rise balcony",
        caption: "Discrete translucent mesh option for apartment fronts",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-safety-net-railing-bengaluru.webp",
        alt: "Tightly laced white bird exclusion mesh on balcony",
        caption: "Clean perimeter anchor points around balcony borders",
      },
    ],
    whatItIs:
      "Pigeon nets are lightweight, open-grid mesh barriers installed across balcony openings, utility ducts, and air-conditioning outdoor unit alcoves. They act purely as a physical exclusion wall so pigeons cannot fly into your balcony space to perch or build nests.",
    materialsUsed: [
      "UV-stabilized HDPE anti-bird netting (smaller aperture mesh designed to block pigeons while preserving light)",
      "Braided perimeter border cord for even edge tension",
      "Wall hooks and concrete plugs suited to indoor/outdoor masonry",
    ],
    whoItSuits: [
      "Apartment owners dealing with pigeon droppings and nesting on utility balconies or behind AC outdoor units",
      "Homeowners looking for a non-lethal barrier that keeps airflow and natural light intact",
      "Residents wanting an unobtrusive outer look from street distance",
    ],
    howInstallationWorks: [
      "We visit to inspect where pigeons enter (main balcony, utility ledge, or open side cutout) and note AC pipe clearances.",
      "We measure the opening and give a clear written quote before starting work.",
      "Technicians install perimeter hooks along ceiling and side walls, leaving clean cutouts around AC drain lines if needed.",
      "The net is stretched tightly without loose pockets so birds cannot slip around edges or get tangled.",
    ],
    whatItDoesNotDo: [
      "Pigeon netting does NOT clean or sanitize existing droppings—balconies should be washed prior to or separately from netting work.",
      "Lightweight pigeon mesh is designed for bird exclusion and is NOT meant for human or heavy load-bearing protection.",
      "Leaving wide gaps for AC pipes or open sides will still let small birds enter.",
    ],
    maintenanceNotes: [
      "Check outer corners periodically to ensure no edge gap has opened up after monsoon winds.",
      "If AC servicing is needed later, request removable corner tying or service access planning rather than cutting the net arbitrarily.",
      "Rinse dried leaves or dust off the mesh with water as needed.",
    ],
    sampleNote:
      "Inspect lightweight UV-stabilized anti-bird netting apertures and discreet perimeter clips during your free site visit.",
    faqs: [
      {
        question: "Do pigeon safety nets trap or hurt birds?",
        answer:
          "No. When installed tightly across an opening, pigeons see the physical barrier and fly away rather than getting trapped.",
      },
      {
        question: "Should we clean existing pigeon droppings before net installation?",
        answer:
          "Yes, we recommend clearing nests and washing droppings from the floor and AC unit before we seal the opening.",
      },
      {
        question: "Can a technician still reach my outdoor AC unit for servicing later?",
        answer:
          "Yes. We can plan accessible perimeter tying along one edge during measurement so an AC technician can reach the unit cleanly.",
      },
    ],
  },

  "balcony-invisible-grills": {
    slug: "balcony-invisible-grills",
    name: "Invisible Grills",
    shortTag: "Balcony, Window & Staircase Wire Grills",
    metaTitle: "Invisible Grills in Bengaluru | Sangeetha Safety Nets",
    metaDescription:
      "Stainless steel invisible grills for balconies, windows, and staircases in Bengaluru by Sangeetha Safety Nets. 10 Years Warranty. Call +91 99720 55520.",
    headline: "Invisible Grills for Balconies, Windows & Staircases",
    summary:
      "Tensioned stainless steel wire cables mounted in aluminium tracks across balconies, windows, and open staircases to provide fall protection while preserving views.",
    image: "/images/sangeetha/sangeetha-balcony-invisible-grills-skyline-bengaluru.webp",
    imageAlt: "Vertical stainless steel wire invisible grills installed on high-rise Bengaluru balcony overlooking city skyline",
    galleryImages: [
      {
        src: "/images/sangeetha/sangeetha-balcony-invisible-grills-skyline-bengaluru.webp",
        alt: "Vertical stainless steel invisible grills on high-rise balcony",
        caption: "Vertical invisible grill setup preserving open skyline views",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-invisible-grills-daylight-bengaluru.webp",
        alt: "Sunlit apartment balcony fitted with vertical invisible grills",
        caption: "Daylight balcony installation with ceiling and parapet anchoring",
      },
      {
        src: "/images/sangeetha/sangeetha-window-invisible-grills-horizontal-bengaluru.webp",
        alt: "Horizontal nylon-coated invisible grill wires overlooking green trees",
        caption: "Horizontal cable orientation on balcony / wide window opening",
      },
      {
        src: "/images/sangeetha/sangeetha-balcony-invisible-grills-exterior-bengaluru.webp",
        alt: "Exterior architectural view of balcony invisible grills",
        caption: "Minimal facade impact viewed from outside the building",
      },
    ],
    whatItIs:
      "Invisible grills consist of slim stainless steel cables encased in clear protective nylon, stretched vertically or horizontally between extruded aluminium tracks anchored to your concrete wall, ceiling, or window frame. They protect balconies, windows, and duplex staircases without heavy iron bars.",
    materialsUsed: [
      "Nylon-coated multi-strand (7×7) stainless steel cable — available in SS316 marine-grade or SS304 grade depending on requirement",
      "Powder-coated or anodized architectural aluminium mounting tracks",
      "Stainless steel wall fasteners, lock nuts, and protective track end-caps",
    ],
    whoItSuits: [
      "Apartments and duplex homes wanting a slim barrier on balconies, windows, or indoor staircases without bulky iron grills",
      "Pet owners whose cats or dogs might chew through plastic nets",
      "Societies that prefer uniform exterior facades over dark metal bars",
    ],
    howInstallationWorks: [
      "We inspect your balcony floor/ceiling alignment, window reveal depth, or staircase banister geometry during a free visit.",
      "We discuss vertical vs horizontal cable orientation and spacing options (2-inch or 3-inch gap), then provide a written quote.",
      "Technicians fix the top and bottom (or left/right) aluminium channel tracks using heavy-duty wall fasteners.",
      "Individual coated cables are threaded through the track lock points, tensioned evenly, capped, and checked for uniform firmness.",
    ],
    whatItDoesNotDo: [
      "Invisible grills are fall-protection and safety barriers; they are NOT heavy burglary-proof security bars against deliberate wire-cutting tools.",
      "Because cables are spaced 2 to 3 inches apart, they do NOT block mosquitoes or small birds unless paired with netting or window mesh.",
      "They cannot be safely tensioned onto hollow gypsum false ceilings or weak decorative POP borders without reaching the true concrete slab.",
    ],
    maintenanceNotes: [
      "Wipe cables gently with a soft damp microfiber cloth to remove city dust; avoid abrasive steel wool that could scratch the clear nylon sleeve.",
      "Check track cover caps periodically and contact us if any individual cable noticeably loses tension.",
      "Do not hang heavy flower pots, laundry racks, or swings directly from the steel cables.",
    ],
    sampleNote:
      "Compare nylon-coated SS316 marine-grade and SS304 7x7 stainless steel cables, aluminium tracks, and 2-inch vs 3-inch spacing samples on site.",
    faqs: [
      {
        question: "Do you install invisible grills for windows and staircases as well as balconies?",
        answer:
          "Yes. Depending on the frame and mounting surface, we measure and install invisible grills on apartment balconies, sliding/openable windows, and open duplex staircases.",
      },
      {
        question: "What cable spacing should I choose?",
        answer:
          "Closer spacing (2 inches) is commonly chosen for homes with young toddlers or small pets, while wider spacing (3 inches) suits open adult balcony protection. We show sample spacing during your visit.",
      },
      {
        question: "What is the difference between SS316 and SS304 cable grades?",
        answer:
          "Both are corrosion-resistant stainless steel alloys. SS316 contains added molybdenum for stronger weather resistance outdoors in rain and moisture, while SS304 is widely used for indoor stairs and sheltered openings.",
      },
    ],
  },

  "ceiling-cloth-hangers": {
    slug: "ceiling-cloth-hangers",
    name: "Ceiling Cloth Drying Hangers",
    shortTag: "Pulley Overhead Balcony Drying Racks",
    metaTitle: "Ceiling Cloth Drying Hangers Bengaluru | Sangeetha Safety Nets",
    metaDescription:
      "Pulley-operated ceiling cloth drying hangers fitted in Bengaluru balconies by Sangeetha Safety Nets. 10 Years Warranty. Call +91 99720 55520.",
    headline: "Ceiling Cloth Drying Hangers for Compact Balconies",
    summary:
      "Overhead stainless steel rods raised and lowered individually with ropes and pulleys so you can dry laundry near the ceiling and keep the balcony floor clear.",
    image: "/images/sangeetha/sangeetha-ceiling-cloth-hangers-six-rods-bengaluru.webp",
    imageAlt: "Six-rod stainless steel ceiling cloth drying hanger installed overhead in a Bengaluru balcony",
    galleryImages: [
      {
        src: "/images/sangeetha/sangeetha-ceiling-cloth-hangers-six-rods-bengaluru.webp",
        alt: "Six-pipe ceiling pulley clothes drying rack fitted cleanly alongside netted balcony",
        caption: "Six-rod overhead ceiling drying system freeing balcony floor area",
      },
      {
        src: "/images/sangeetha/sangeetha-ceiling-cloth-hangers-installation-bengaluru.webp",
        alt: "Technician completing overhead cloth hanger and balcony grill fitting in Bengaluru",
        caption: "On-site installation alongside invisible grill work",
      },
      {
        src: "/images/sangeetha/sangeetha-pulley-cloth-hanger-clear-balcony-bengaluru.webp",
        alt: "Lowered stainless steel drying pipes suspended from ceiling pulleys",
        caption: "Individual lowering rods anchored to wall cleat ropes",
      },
      {
        src: "/images/sangeetha/sangeetha-ceiling-cloth-hangers-dual-unit-bengaluru.webp",
        alt: "Dual parallel ceiling-mounted cloth drying units installed side-by-side",
        caption: "Dual-set layout for wider utility balconies",
      },
    ],
    whatItIs:
      "Ceiling cloth drying hangers use parallel stainless steel rods suspended by braided nylon cords and ceiling-mounted pulleys. Each rod lowers comfortably to chest height for hanging wet clothes and pulls neatly back up close to the balcony ceiling using wall-cleat locks.",
    materialsUsed: [
      "SS304 grade stainless steel hollow drying pipes (sized to fit your balcony span)",
      "Heavy-duty braided nylon pulley cords and smooth wheel ceiling brackets",
      "Wall-mounted rope cleat brackets for holding loaded rods up securely",
    ],
    whoItSuits: [
      "2BHK and 3BHK apartments where standing floor drying racks block balcony doors or walkways",
      "Utility balconies that need overhead drying space above washing machines",
      "Families wanting tidy, wind-stable laundry drying off the floor",
    ],
    howInstallationWorks: [
      "We visit to check your balcony ceiling material (true RCC concrete vs gypsum false ceiling), clearance height, and light fixtures.",
      "We measure usable span length and provide a written quote for the selected rod length and pipe count before work starts.",
      "Technicians drill ceiling brackets into the overhead concrete slab, mount the wall rope cleat, and thread each rod evenly.",
      "Every pulley is tested to confirm smooth raising and lowering before handover.",
    ],
    whatItDoesNotDo: [
      "Ceiling hangers CANNOT be anchored directly into thin gypsum/POP false ceilings; if there is a false ceiling, concrete slab access or extension brackets must be evaluated first.",
      "Rods are designed for regular household laundry and should not be overloaded with heavy wet rugs, carpets, or pulled downward forcibly.",
      "It does not protect balcony openings from falls or birds.",
    ],
    maintenanceNotes: [
      "Distribute heavy wet bedsheets and jeans evenly along the rod rather than bunching them on one end.",
      "Wipe stainless rods occasionally with a dry cloth during monsoon months to remove urban grime.",
      "Lower and raise rods steadily using both hands on the pulley cord rather than jerking sideways.",
    ],
    sampleNote:
      "Inspect SS304 stainless steel drying pipes, pulley brackets, and braided cord samples during your free ceiling check.",
    faqs: [
      {
        question: "Can ceiling cloth hangers be installed if my balcony has a false ceiling?",
        answer:
          "A hanger must bear weight on the structural concrete slab above, not the false ceiling sheet. During the free site visit, we check ceiling height and whether extension mounting to the concrete slab is feasible.",
      },
      {
        question: "How much space is needed between rods and the wall?",
        answer:
          "We measure around ceiling lights, fans, and sliding window heights so lowered rods clear obstructions cleanly.",
      },
      {
        question: "How do I book a ceiling cloth hanger measurement?",
        answer:
          "Call +91 99720 55520 or send an enquiry form anytime. We inspect your ceiling surface free of charge and provide a written quote.",
      },
    ],
  },
};

export const servicesList = Object.values(servicesData);
