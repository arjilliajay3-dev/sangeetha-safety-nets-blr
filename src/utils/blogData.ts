export interface BlogArticle {
  slug: string;
  title: string;
  publishedAt: string;
  readingTime: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  summary: string;
  introduction: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedServiceSlug: string;
  relatedServiceName: string;
}

export const blogData: Record<string, BlogArticle> = {
  "popular-safety-net-and-invisible-grill-materials-grades": {
    slug: "popular-safety-net-and-invisible-grill-materials-grades",
    title: "Popular Safety Net & Invisible Grill Materials and Grades Explained",
    publishedAt: "2026-12-20",
    readingTime: "6 min read",
    categoryLabel: "Materials & Grades",
    image: "/images/sangeetha/sangeetha-invisible-grill-cable-spools-warehouse.webp",
    imageAlt: "Stacked stainless steel invisible grill cable spools at Sangeetha Safety Nets workshop",
    summary:
      "A clear breakdown of popular safety net materials (UV-stabilized HDPE vs Nylon), twine thickness, mesh apertures, and stainless steel invisible grill cable grades (SS316 vs SS304 vs SS201).",
    introduction:
      "Before installing a safety net, invisible grill, or ceiling cloth hanger in your home, knowing what the common material grades actually mean helps you compare options accurately during a site inspection.",
    sections: [
      {
        heading: "1. HDPE vs. Nylon (Polyamide) Safety Netting",
        paragraphs: [
          "HDPE (High-Density Polyethylene) is the most widely used synthetic netting material for outdoor balconies in Bengaluru. Virgin HDPE monofilament cords treated with UV stabilizers resist sunlight brittleness and absorb practically no rainwater, helping reduce sagging in wet monsoon weather.",
          "Nylon (Polyamide) netting feels softer to the touch and has strong stretch properties under shock loads, making it useful in indoor or sheltered areas. However, untreated nylon can absorb trace moisture outdoors over time compared to hydrophobic HDPE, so UV protection is important if installed in direct sun.",
        ],
      },
      {
        heading: "2. Common Net Thicknesses (mm) & Mesh Opening Sizes",
        paragraphs: [
          "Twine Thickness (Gauge): Lighter 1.0mm to 1.2mm cords are typically chosen for pigeon exclusion because they look thin against the sky. Thicker 1.5mm, 2.0mm, and 2.5mm multi-ply twisted cords are used for residential balcony enclosures, child barriers, and pet netting.",
          "Mesh Aperture Size: 25mm (1 inch) or 35mm square apertures keep out pigeons and small items while keeping light open. Larger 45mm to 50mm squares are common for general balcony fall-barrier netting where airflow and minimal visual clutter matter most.",
          "Knotted vs. Knotless Construction: Machine-knotted mesh holds tight individual squares so a tear at one point does not easily unzip across the rest of the panel.",
        ],
      },
      {
        heading: "3. Stainless Steel Grades for Invisible Grills (SS316 vs SS304 vs SS201)",
        paragraphs: [
          "SS316 (Marine Grade): Contains chromium, nickel, and around 2% added molybdenum. That extra molybdenum gives SS316 stronger resistance against pitting corrosion caused by monsoon humidity and urban air pollutants, making it the preferred steel grade for exposed high-rise exterior balconies.",
          "SS304 (Architectural Standard Grade): A dependable austenitic stainless steel widely used for indoor staircases, sheltered window reveals, and ceiling cloth drying hanger pipes. While corrosion-resistant in normal indoor conditions, it lacks the molybdenum alloy found in SS316.",
          "SS201 (Lower-Cost Grade to Watch Out For): Contains lower nickel and higher manganese. Under heavy outdoor rain and dust, SS201 cables can develop surface rust spots much earlier than SS304 or SS316.",
        ],
      },
      {
        heading: "4. Cable Structure, Nylon Coating & Track Alloys",
        paragraphs: [
          "Invisible grill wires typically use a 7×7 stranded stainless steel core (seven bundles of seven fine wires twisted together for flexibility and tension) encased in a smooth, clear nylon protective sleeve. The clear sleeve protects bare hands from metal friction and keeps moisture away from the core.",
          "Tracks are usually made from powder-coated or anodized extruded aluminium (such as 6063 alloy) with hidden screw channels and nylon lock bushes so cables stay neatly spaced at 2-inch (50mm) or 3-inch (75mm) intervals.",
        ],
      },
    ],
    relatedServiceSlug: "balcony-invisible-grills",
    relatedServiceName: "Invisible Grills",
  },

  "how-to-choose-balcony-safety-nets-for-apartments": {
    slug: "how-to-choose-balcony-safety-nets-for-apartments",
    title: "How to Choose Balcony Safety Nets for Bengaluru Apartments",
    publishedAt: "2026-11-15",
    readingTime: "4 min read",
    categoryLabel: "Buyer Guide",
    image: "/images/sangeetha/sangeetha-balcony-safety-nets-marathahalli-bengaluru.webp",
    imageAlt: "High-rise Bengaluru apartment balcony fitted with translucent balcony safety net",
    summary:
      "A practical checklist for Bengaluru apartment residents comparing HDPE mesh thickness, opening sizes, anchor hardware grades, and society permission.",
    introduction:
      "Choosing a safety net for an apartment balcony comes down to what problem you are trying to solve—bird exclusion, toddler fall-barrier support, or keeping indoor pets safe—and how your balcony walls are constructed.",
    sections: [
      {
        heading: "1. Match the Mesh Grade to Your Primary Purpose",
        paragraphs: [
          "Different situations call for different net thickness and hole sizes. For pigeon exclusion, a thinner 1.0mm–1.2mm UV-stabilized HDPE mesh with 25mm openings keeps birds out without looking heavy. For child or pet fall barriers, thicker 1.5mm–2.5mm cords with tighter edge lacing are preferred.",
          "Ask to hold and inspect actual twine and hook samples during the site visit rather than choosing solely from pictures.",
        ],
      },
      {
        heading: "2. Check Anchor Hardware & Wall Surfaces",
        paragraphs: [
          "Netting relies on its perimeter anchor hooks. SS304 stainless steel J-hooks and heavy-duty wall plugs resist outdoor monsoon rust far better than ordinary mild-steel or thin painted nails, which can stain plaster with rust streaks over time.",
          "Solid RCC concrete beams hold anchors cleanly, whereas hollow tiles, wood cladding, or gypsum false ceilings require checking alternative solid fixing lines during measurement.",
        ],
      },
      {
        heading: "3. Ask Your Apartment Association About Facade Rules",
        paragraphs: [
          "Many Bengaluru RWAs and apartment associations permit balcony safety nets and invisible grills but prefer neutral colours (transparent, black, or dark grey) or require tool entry passes.",
        ],
      },
    ],
    relatedServiceSlug: "balcony-safety-nets",
    relatedServiceName: "Balcony Safety Nets",
  },

  "safety-nets-vs-invisible-grills-comparison": {
    slug: "safety-nets-vs-invisible-grills-comparison",
    title: "Safety Nets vs. Invisible Grills: Key Differences for Homeowners",
    publishedAt: "2026-11-20",
    readingTime: "5 min read",
    categoryLabel: "Comparison",
    image: "/images/sangeetha/sangeetha-balcony-invisible-grills-skyline-bengaluru.webp",
    imageAlt: "Vertical stainless steel invisible grills installed on high-rise Bengaluru balcony",
    summary:
      "An objective comparison of HDPE safety netting and nylon-coated stainless steel invisible grills covering appearance, pets, pigeon control, and maintenance.",
    introduction:
      "Apartment owners frequently ask whether they should choose traditional HDPE safety netting or tensioned stainless steel invisible grills. Neither option is universally better—each suits different priorities.",
    sections: [
      {
        heading: "Visual Appearance and Track Structure",
        paragraphs: [
          "HDPE netting creates a cross-hatched mesh pattern across the balcony opening. From inside, it is noticeable close up, though neutral dark or translucent cords blend into the background from a distance.",
          "Invisible grills use parallel SS316 or SS304 nylon-coated cables mounted inside aluminium tracks with no horizontal cross-cords (when fitted vertically). Most homeowners pick them when maintaining an uncluttered view is top priority.",
        ],
      },
      {
        heading: "Pets That Chew and Pigeon Exclusion",
        paragraphs: [
          "If your primary issue is pigeons nesting on utility ledges or AC shelves, tightly fitted HDPE pigeon netting is usually more practical because small birds can sometimes squeeze past 3-inch invisible grill gaps.",
          "Conversely, if you have a dog or cat that chews plastic cords, metal-core stainless steel invisible grills resist biting far better than polymer netting.",
        ],
      },
      {
        heading: "Tenants vs. Long-Term Homeowners",
        paragraphs: [
          "Safety nets are straightforward to unhook if you live in a rented flat and expect to move within a couple of years. Invisible grills use anchored aluminium channel tracks suited to permanent owner-occupied apartments.",
        ],
      },
    ],
    relatedServiceSlug: "balcony-invisible-grills",
    relatedServiceName: "Invisible Grills",
  },

  "how-to-prepare-your-balcony-for-site-measurement": {
    slug: "how-to-prepare-your-balcony-for-site-measurement",
    title: "How to Prepare Your Balcony for Site Measurement & Installation",
    publishedAt: "2026-11-24",
    readingTime: "4 min read",
    categoryLabel: "Preparation Checklist",
    image: "/images/sangeetha/sangeetha-ceiling-cloth-hangers-installation-bengaluru.webp",
    imageAlt: "Technician installing overhead ceiling cloth hanger and balcony invisible grill in Bengaluru",
    summary:
      "Simple steps to take before measurement or installation—including surface checks for HDPE nets, invisible grill tracks, and SS304 ceiling cloth hangers.",
    introduction:
      "A smooth safety net, invisible grill, or ceiling cloth hanger installation starts with clear balcony access and understanding what surfaces your home has.",
    sections: [
      {
        heading: "1. Clear the Edge Along the Railing",
        paragraphs: [
          "Before installation day, move fragile potted plants, glass tables, and floor drying racks back from the parapet wall so technicians can place ladders safely and pull border lines tightly.",
        ],
      },
      {
        heading: "2. Check False Ceilings Before Ordering Ceiling Cloth Hangers",
        paragraphs: [
          "Pulley-operated ceiling cloth drying hangers with SS304 stainless steel pipes must bear wet laundry weight on a structural RCC concrete slab—not thin gypsum or POP false ceilings. During the measurement visit, we inspect whether true concrete above a false ceiling can be reached safely.",
        ],
      },
      {
        heading: "3. Wash Old Pigeon Droppings & Note AC Unit Access",
        paragraphs: [
          "If booking pigeon netting, clear old nests and wash droppings before the opening is enclosed. Also point out outdoor AC units so we can leave an accessible perimeter tie edge for future AC servicing.",
        ],
      },
    ],
    relatedServiceSlug: "pigeon-safety-nets",
    relatedServiceName: "Pigeon Nets",
  },
};

export const blogList = Object.values(blogData);
