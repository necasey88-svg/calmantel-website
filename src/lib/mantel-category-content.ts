// Extra editorial content (intro, sections, FAQ, gallery, OG image) for the two
// mantel category pages getting the premium content/SEO pass. Only `contemporary`
// and `wood-surrounds` are keyed here — every other /mantels/<slug> page keeps
// rendering exactly as it did before (see src/app/mantels/[slug]/page.tsx, which
// only looks up this map for those two slugs).

export interface MantelCategoryFaq {
  question: string;
  answer: string;
}

export interface MantelCategorySection {
  heading: string;
  // One or more paragraphs; may contain `[text](/path)` markdown links, same
  // convention as src/lib/insights-data.ts.
  paragraphs: string[];
}

export interface MantelCategoryGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface MantelCategoryContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  introParagraphs: string[];
  sections: MantelCategorySection[];
  faq: MantelCategoryFaq[];
  gallery: MantelCategoryGalleryImage[];
}

export const mantelCategoryContent: Record<string, MantelCategoryContent> = {
  contemporary: {
    slug: "contemporary",
    metaTitle: "Contemporary Mantels | Modern Precast Fireplace Surrounds",
    metaDescription:
      "Explore contemporary precast concrete fireplace mantels with clean lines and smooth profiles, in 10 colors and up to four finishes. Manufactured in California since 1987.",
    ogImage: "/projects/new-construction/odcoug-42ts-nullarbor.jpg",
    introParagraphs: [
      "Contemporary mantels are built around restraint: clean horizontal lines, simple profiles, and finishes that let the fireplace and the room do the talking. Our contemporary collection is cast in precast concrete and manufactured in California, where California Mantel & Fireplace has been making mantels since 1987. You'll find minimal picture-frame surrounds like the Ashford and Sausalito, streamlined designs like the Bolte and Nullarbor, and styles with subtle texture, such as the Fluted Filler.",
      "Because precast is non-combustible, these surrounds can sit close to a gas or electric fireplace opening, which makes them a natural fit for the linear and wide-format fireplaces common in newer California homes. Each piece can be finished in our range of [10 base colors](/mantels/colors-finishes) and up to four hand-applied finish types, from a clean Smooth surface to Old World, Stone World, and Travertine textures.",
      "Browse the collection below, then bring your fireplace opening size and a few room photos to a showroom consultation. We'll help you compare scale, finish, and proportion in person before you decide.",
    ],
    sections: [
      {
        heading: "Choosing scale and proportion",
        paragraphs: [
          "Start with the fireplace opening, then think about the wall around it. A mantel opening needs to be at least as wide as the firebox, and a larger mantel can be fitted with fillers, so the opening size sets the minimum rather than an exact match. The overall shelf width then has to fit the wall space available.",
          "In a tall, open great room, a wider surround or one paired with an [overmantel](/mantels/overmantels) can keep the fireplace from looking undersized. In a smaller room, a lower-profile surround keeps the wall calm. If a TV will hang above the fireplace, plan the mantel height and shelf depth around it from the start. Bring your measurements to a consultation and we'll check the fit with you.",
        ],
      },
      {
        heading: "Pairing a contemporary mantel with a gas or electric fireplace",
        paragraphs: [
          "Most contemporary surrounds on this page are described for gas fireplaces, electric fireplaces, or traditional hearth installations. Precast concrete is non-combustible, so it gives you more freedom in how close the surround sits to the opening. The fireplace itself still has its own clearance requirements, so we plan the mantel and the appliance together. If you're replacing an open wood-burning fireplace, our [gas fireplace inserts](/fireplaces/gas-inserts) are worth a look alongside the surround. See [recent projects](/projects) for finished combinations.",
        ],
      },
      {
        heading: "Finishes",
        paragraphs: [
          "Our precast mantels come in 10 base colors, each offered in up to four hand-applied finish types. Smooth gives a clean, refined surface with a contemporary feel. Old World, Stone World, and Travertine add texture and depth. Because every finish is applied by hand, subtle variations are part of the look. Compare them on our [colors and finishes](/mantels/colors-finishes) page, and visit a showroom to see physical samples.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a contemporary fireplace mantel?",
        answer:
          "A contemporary mantel uses clean lines, simple profiles, and understated detail rather than ornate carving. Our contemporary mantels are cast in precast concrete and are designed to complement modern and transitional interiors.",
      },
      {
        question: "Are contemporary mantels made of precast concrete?",
        answer: "Yes. The contemporary mantels in this collection are precast concrete, manufactured in California.",
      },
      {
        question: "Can a contemporary precast mantel be used with a gas or electric fireplace?",
        answer:
          "Yes. Most contemporary surrounds in this collection are described as suited for gas fireplaces, electric fireplaces, or traditional hearth installations. We'll confirm the fit for your specific fireplace at a consultation.",
      },
      {
        question: "What finishes are available on contemporary precast mantels?",
        answer:
          "Our precast mantels are available in 10 base colors, each offered in up to four hand-applied finish types: Smooth, Old World, Stone World, and Travertine. Not every color comes in every finish, so see our colors and finishes page or visit a showroom for samples.",
      },
      {
        question: "How do I know what size mantel will fit my fireplace?",
        answer:
          "The mantel opening must be at least as wide as the firebox opening, and the overall shelf width must fit your wall space. Send us your dimensions or a room photo, or book a showroom consultation, and we'll help confirm the right size.",
      },
    ],
    gallery: [
      {
        src: "/projects/new-construction/odcoug-42ts-nullarbor.jpg",
        alt: "Nullarbor contemporary precast mantel with a gas fireplace in a new-construction living room",
        caption: "Nullarbor with a gas fireplace",
      },
      {
        src: "/projects/new-construction/true-42s-nullarbor.jpg",
        alt: "Nullarbor precast mantel surround around a wide gas fireplace",
        caption: "Nullarbor, clean-lined profile",
      },
      {
        src: "/projects/audited-before-after/35-25761-manly-smooth-bianco-after.webp",
        alt: "Manly Smooth precast mantel in Bianco with a clean, simple profile",
        caption: "Manly Smooth in Bianco",
      },
      {
        src: "/mantels/ashford.png",
        alt: "Ashford contemporary precast mantel with a long horizontal opening",
        caption: "Ashford",
      },
    ],
  },
  "wood-surrounds": {
    slug: "wood-surrounds",
    metaTitle: "Wood Mantel Surrounds | Painted & Stained Fireplace Surrounds",
    metaDescription:
      "Handcrafted solid wood fireplace mantel surrounds in oak, pecan, maple, and beech, ready to paint, stain, or leave natural. Traditional and transitional styles.",
    ogImage: "/mantels/wood-surrounds-room-scene.webp",
    introParagraphs: [
      "There's a warmth to real wood that suits so many California homes, from craftsman bungalows to relaxed transitional living rooms. Our wood mantel surrounds are handcrafted from solid wood and shown here in traditional and transitional styles, including the columned Melbourne and Peterborough, the clean-lined Fremantle and Sydney, and the paneled Canberra and Benedict.",
      "Each solid wood surround can be made in your choice of oak, pecan, maple, or beech. You can stain it to bring out the natural grain, paint it to match your trim or cabinetry, or leave it natural. That flexibility makes a wood surround easy to coordinate with the rest of the room, whether you want a soft painted white or a rich, warm stain.",
      "Because wood is a combustible material, a wood mantel needs to be placed with the fireplace's clearance requirements in mind. We plan the surround and the fireplace together so the finished look is both beautiful and properly fitted. Browse the collection below, and bring your fireplace details to a showroom consultation when you're ready to compare options.",
    ],
    sections: [
      {
        heading: "Paint vs. stain",
        paragraphs: [
          "Stain lets the wood grain show through, so it's a good choice when you want the natural character of oak, pecan, maple, or beech to be part of the design. Paint gives a uniform color that can match trim, built-ins, or cabinetry, from classic white to deeper tones. Our solid wood surrounds arrive ready for you to stain or paint on site, or leave natural. If you're deciding, bring paint chips or a cabinet sample to your consultation so we can look at the options together.",
        ],
      },
      {
        heading: "Wood vs. precast",
        paragraphs: [
          "Wood and precast each have their strengths. Solid wood brings natural grain and a handcrafted feel, and it can be stained or painted to suit the room. [Precast concrete](/mantels/contemporary) is non-combustible, comes in 10 base colors and up to four finish types, and can take on smooth or textured stone-like looks. Some of our [precast beams](/mantels/beams) are even cast to look like wood. If you love the look of wood but want a non-combustible material, ask us about those options.",
        ],
      },
      {
        heading: "Clearances around gas or electric fireplaces",
        paragraphs: [
          "Wood is combustible, so a wood mantel shelf has to sit far enough above the fireplace opening, and project only as far as the clearance requirements allow. Those requirements come from the fireplace manufacturer's documentation and local code. Gas inserts and gas fireplaces each publish their own figures, and electric fireplaces have their own installation instructions. Precast, by contrast, is non-combustible. Send us your fireplace model and opening size, or book a consultation, and we'll check the wood mantel clearance with you before you commit.",
        ],
      },
    ],
    faq: [
      {
        question: "What wood species are your wood mantel surrounds available in?",
        answer: "Our solid wood mantels and wood beams are available in a choice of oak, pecan, maple, or beech.",
      },
      {
        question: "Can wood mantel surrounds be painted or stained?",
        answer: "Yes. Solid wood surrounds can be stained or painted on site to match your room, or left natural.",
      },
      {
        question: "Are your wood mantel surrounds solid wood?",
        answer: "Yes. Our wood mantel surrounds are handcrafted from solid wood.",
      },
      {
        question: "What's the difference between a wood mantel and a precast mantel?",
        answer:
          "Wood mantels are solid wood with natural grain and can be stained or painted. Precast concrete mantels are non-combustible and come in 10 base colors and up to four finish types, including smooth and textured stone-like finishes.",
      },
      {
        question: "Can I put a wood mantel around a gas fireplace or gas insert?",
        answer:
          "Often yes, as long as the wood mantel meets the fireplace's clearance requirements, because wood is combustible. Clearance depends on the fireplace model, so share your model and opening size with us and we'll check the fit.",
      },
    ],
    gallery: [
      {
        src: "/mantels/wood-surrounds-room-scene.webp",
        alt: "Stained wood fireplace mantel surround with columns in a living room",
        caption: "Stained wood surround",
      },
      {
        src: "/projects/audited-before-after/26-28390-sydney-mantel-cap-paint-grade-after.webp",
        alt: "Painted Sydney mantel cap above a gas fireplace set in a brick wall",
        caption: "Sydney mantel cap, paint grade, on brick",
      },
      {
        src: "/mantels/hobart-1.png",
        alt: "Hobart solid wood mantel surround with a wide top shelf and vertical pillars",
        caption: "Hobart",
      },
      {
        src: "/mantels/melbourne.png",
        alt: "Melbourne solid wood mantel surround with columns and a paneled frieze",
        caption: "Melbourne",
      },
    ],
  },
};

export function getMantelCategoryContent(slug: string): MantelCategoryContent | undefined {
  return mantelCategoryContent[slug];
}
