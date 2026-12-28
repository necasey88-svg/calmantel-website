export type InsightPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  content: {
    heading?: string;
    body?: string;
    image?: { src: string; alt: string };
    // Optional CTA panel — only rendered when present, so other posts are unaffected.
    cta?: {
      heading?: string;
      text?: string;
      buttons: { label: string; href: string; variant: "primary" | "secondary" }[];
    };
    // Optional photo gallery — only rendered when present, so other posts are unaffected.
    gallery?: {
      heading?: string;
      images: { src: string; alt: string; caption: string }[];
    };
    // Optional bulleted list (e.g. a "Key Points" summary) — only rendered when present.
    list?: {
      heading?: string;
      items: string[];
    };
    // Optional comparison table — only rendered when present.
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
};

export const insightPosts: InsightPost[] = [
  {
    slug: "how-to-choose-a-gas-fireplace-insert",
    title: "Choose a Gas Fireplace Insert: Size, BTU, Venting",
    excerpt:
      "Learn how to choose the right gas fireplace insert for your existing firebox. Measure correctly, meet CA/NV codes, and know when to involve a specialist.",
    date: "September 2, 2026",
    author: "Natalie Casey",
    category: "Buying Guide",
    content: [
      {
        body: "A gas fireplace insert can turn a drafty, unused firebox into the warmest seat in the house. But pick the wrong size, venting setup, or BTU rating and you'll spend thousands on an appliance that either overwhelms a small room or barely takes the edge off a large one. The stakes are higher than most buyers expect. Mismatched dimensions mean costly returns. Incorrect venting can violate local building codes. And in parts of California and Nevada, permitting requirements add another layer of complexity that generic online advice rarely covers. Below, you'll find a practical decision framework: how to measure, what venting options actually work for retrofit installs, how to match heat output to your space, and when to stop Googling and call a professional.",
      },
      {
        image: {
          src: "/insights/how-to-choose-a-gas-fireplace-insert/measure-firebox.webp",
          alt: "A homeowner crouching near a traditional masonry fireplace opening with a tape measure extended across the firebox width",
        },
      },
      {
        heading: "What Is a Gas Fireplace Insert, and Do You Actually Need One?",
        body: "A gas insert is a sealed, factory-built firebox that slides into an existing masonry or factory-built fireplace opening. It connects to your gas supply and vents combustion gases through a liner that runs up your existing chimney. That's what separates it from gas logs (which sit inside an open fireplace and vent up the chimney unlined) and from a built-in gas fireplace (which gets framed into new construction and doesn't require an existing firebox at all). If you're unsure whether your hearth setup calls for an insert or something else entirely, a good starting point is understanding the [difference between a gas fireplace and a gas insert](/insights/cosmo-vs-cosmo-gas-fireplace-or-gas-insert). Why does the distinction matter? Inserts are purpose-built for retrofits. They're designed to fit inside the constraints of an existing opening, which means dimensions, venting paths, and clearances are non-negotiable. You can see the range of styles in the [gas fireplace inserts we carry](/fireplaces/gas-inserts), from classic log sets to modern glass media.",
      },
      {
        heading: "How to Measure Your Fireplace Opening for the Right Insert",
        body: "Grab a tape measure before you start shopping. The most common and most expensive mistake is ordering an insert that doesn't physically fit.",
      },
      {
        heading: "The Five Measurements You Need",
        body: "Take these from inside the firebox, with any grate or log set removed: front width, measured across the widest point at the front opening; rear width, measured across the back wall (most fireboxes taper inward, so this number will be smaller); opening height, measured from the hearth floor to the top of the opening at center; firebox depth, measured from the front face straight back to the rear wall; and hearth depth, measured from the front of the fireplace opening outward to the edge of the hearth. The taper matters more than most guides acknowledge. A firebox that measures 36 inches across the front but only 22 inches at the back won't accept every 36-inch insert. Always check both the front and rear width specs on the manufacturer's spec sheet.",
      },
      {
        body: "Have your measurements in hand? Compare them against the [gas inserts we carry](/fireplaces/gas-inserts), or [book a showroom consultation](/booking) and our team will help you match the right insert size and model to your firebox.",
      },
      {
        cta: {
          heading: "Have your measurements? Let's match them to an insert.",
          text: "Bring your five measurements to a showroom consultation, or compare the gas inserts we carry.",
          buttons: [
            { label: "Book a Showroom Consultation", href: "/booking", variant: "primary" },
            { label: "Browse Gas Inserts", href: "/fireplaces/gas-inserts", variant: "secondary" },
          ],
        },
      },
      {
        heading: "Clearance and Mantel Fit",
        body: "Every insert requires minimum clearances to combustible materials, including your mantel. If you have a wood surround, the insert's documentation will specify how far the mantel must sit above and to the sides of the unit. This is where aesthetics and safety collide. A beautifully proportioned mantel installed two inches too close to the insert violates code. Plan both elements together, rather than buying the insert first and the mantel second, to avoid that headache entirely. Current [fireplace design trends for California homes](/insights/modern-fireplace-design-trends-2026) emphasize clean surrounds with generous proportions, and those proportions depend on knowing your clearance numbers upfront.",
      },
      {
        gallery: {
          heading: "Recent gas insert installations",
          images: [
            {
              src: "/projects/audited-before-after/01-29073-heat-and-glo-supreme-25-gas-insert-after.webp",
              alt: "Heat & Glo Supreme 25 gas insert installed in a stone fireplace surround",
              caption: "Heat & Glo Supreme 25 gas insert in a stone surround",
            },
            {
              src: "/projects/audited-before-after/13-28929-heat-and-glo-supreme-35-with-woomera-old-world-after.webp",
              alt: "Heat & Glo Supreme 35 gas insert with a Woomera mantel surround in a living room",
              caption: "Heat & Glo Supreme 35 gas insert with a Woomera surround",
            },
            {
              src: "/projects/audited-before-after/17-27960-heat-and-glo-supreme-35-with-iron-age-front-new-bronze-after.webp",
              alt: "Heat & Glo Supreme 35 gas insert with an Iron Age front and a wood beam mantel above",
              caption: "Heat & Glo Supreme 35 gas insert with an Iron Age front and wood beam",
            },
          ],
        },
      },
      {
        heading: "Gas Insert Venting: Direct Vent, B-Vent, and What Works for Retrofits",
        body: "Venting is the single biggest variable that separates a safe, code-compliant install from a problematic one. Here's how the three main types break down for inserts. Direct vent is the standard for modern gas inserts and the one we'd recommend in almost every case. It uses a coaxial liner (pipe within a pipe) that draws combustion air from outside and exhausts fumes back out through the chimney. The firebox stays sealed from your living space, which means your indoor air quality stays clean and efficiency stays high. B-vent (natural vent) pulls combustion air from the room and vents up the chimney. These units are less efficient and less common in newer inserts. They also require adequate room volume for combustion air supply. Vent-free units don't vent at all. While legal in some jurisdictions, they're restricted or banned in certain California air districts. We'd generally steer you toward direct vent unless you have a very specific use case. Your existing chimney condition determines what's feasible — a cracked flue liner or deteriorating masonry may need repair before any insert goes in. Start with a chimney inspection.",
      },
      {
        body: "Not sure which venting setup fits your chimney? Every fireplace is a little different. [Book a showroom consultation](/booking) at our Anaheim, Dublin, or Sacramento showroom to see inserts in person and talk through venting, fit, and finish with a hearth specialist.",
      },
      {
        body: "Find your nearest showroom: [Anaheim showroom](/showrooms/anaheim), [Sacramento showroom](/showrooms/sacramento), or [Dublin showroom](/showrooms/dublin).",
      },
      {
        image: {
          src: "/insights/how-to-choose-a-gas-fireplace-insert/living-room-insert.webp",
          alt: "Interior of a warm living room at dusk with a lit gas fireplace insert glowing inside a stone surround",
        },
      },
      {
        heading: "BTU Guide: How Much Heat Output Do You Actually Need?",
        body: "BTU (British Thermal Unit) ratings tell you how much heat the unit produces. But the number on the box isn't the whole story.",
      },
      {
        heading: "Matching BTUs to Room Size and Climate",
        body: "A rough rule of thumb: you need about 20 BTUs per square foot in a mild climate and up to 35 BTUs per square foot in colder areas. A 400-square-foot living room in coastal Southern California might only need an 8,000 BTU insert for supplemental warmth. The same room in Reno during January might call for 14,000 BTUs or more. But those numbers shift based on ceiling height and how well your home insulates. A vaulted ceiling with single-pane windows loses heat fast, even in a temperate zone. How will you use the insert? Supplemental heat on chilly evenings calls for a smaller unit than primary-source heating during winter months.",
      },
      {
        heading: "Efficiency Ratings Tell the Real Story",
        body: "An insert rated at 30,000 BTUs with 80% efficiency delivers 24,000 BTUs of usable heat. One rated at 25,000 BTUs with 90% efficiency delivers 22,500. The gap narrows fast. Always compare how much heat you actually get. The U.S. EPA's BurnWise program notes that [gas inserts offer significant efficiency gains over open fireplaces](https://www.epa.gov/burnwise/frequent-questions-about-wood-burning-appliances), which typically lose most of their heat up the chimney. That efficiency advantage is the whole reason inserts exist.",
      },
      {
        heading: "Natural Gas vs. Propane: Which Fuel Fits Your Situation?",
        body: "Most inserts are available in both natural gas and propane configurations. Your choice usually comes down to what's already available at your property. If you have an existing natural gas line near the fireplace, that's the obvious path. Running a new gas line adds cost, typically several hundred dollars or more depending on distance and local labor rates. Propane is the go-to for rural properties in Nevada or mountain communities in California where natural gas service isn't available. Propane burns slightly hotter per cubic foot, but refilling your tank adds an ongoing cost that piped natural gas avoids. Neither fuel is objectively \"better.\" Match it to your infrastructure and budget.",
      },
      {
        heading: "What Does a Gas Insert Actually Cost to Install?",
        body: "The insert itself is only one line item. A realistic budget accounts for several components, and skipping any of them leads to surprise invoices mid-project: the insert unit (firebox, burner, glass front); venting and liner (a coaxial liner for direct vent through your existing chimney); gas line work (running or extending a gas line); electrical (an outlet for the blower and ignition, if not battery-powered); surround and finish (mantel, facing, tile, or stone); labor (professional installation and testing); and permits (required in most California and Nevada jurisdictions). Budget note for Bay Area homeowners: the Bay Area Air Quality Management District's Clean HEET program [does not cover gas fireplace inserts](https://www.baaqmd.gov/~/media/files/strategic-incentives/clean-heet-program/clean-heet_program-guidelines-terms-and-conditions-pdf.pdf?rev=338eaac0169c45d1b9e6772ac7212a38). Factor that into your financial planning if you were counting on rebate assistance. When you're weighing the ongoing expense, understanding [how to maintain your gas fireplace for safe and efficient use](/insights/how-to-maintain-your-gas-fireplace) helps you anticipate annual service costs and avoid deferred surprises.",
      },
      {
        image: {
          src: "/insights/how-to-choose-a-gas-fireplace-insert/insert-closeup.webp",
          alt: "Close-up detail of a modern gas fireplace insert with realistic ceramic logs and a dancing flame",
        },
      },
      {
        heading: "When to Stop DIY-ing and Call a Pro",
        body: "You can absolutely handle the research, measuring, and comparing features on your own. That homework saves time and money. But certain steps require a licensed professional, and this is where cutting corners creates real risk. Have a certified technician inspect your chimney to assess structural integrity and confirm your flue can accept a liner. Gas line work requires a licensed plumber or gas fitter in both California and Nevada. And installing the insert itself involves testing gas connections, verifying combustion air supply, and confirming clearances to combustible materials. If you're also selecting a mantel, having a single team coordinate the insert and the surround avoids the clearance conflicts we described earlier. That integrated approach — designing the full fireplace composition rather than assembling it in pieces — is where the difference between a good result and a great one shows up.",
      },
      {
        heading: "What Affects the Cost of a Gas Fireplace Insert Project?",
        body: "Because every existing fireplace, chimney, and gas run is different, a turnkey gas insert installation is quoted to the home rather than as a flat box price. Five factors drive the total project cost. Insert tier and size: larger viewing areas, higher BTU ratings, cast-iron or architectural fronts, and premium flame/log packages (such as [Heat & Glo Supreme](/fireplaces/gas-inserts/supreme) and [Escape](/fireplaces/gas-inserts/escape), [Mendota FireIn](/fireplaces/gas-inserts/mendota-firein), or [Ortal Wilderness](/fireplaces/gas-inserts/ortal-wilderness)) sit at different equipment tiers than entry models like the [Heat & Glo Provident](/fireplaces/gas-inserts/provident). Chimney liner and venting: direct-vent inserts require a dedicated dual-liner (intake and exhaust) run up the existing flue to a new termination cap, and taller two-story chimneys, steep roof pitches, or offset flues add liner length and labor. Gas line and electrical access: if a properly sized gas stub and 110V power are already inside the firebox, hookup is straightforward, while running a new gas line from the meter or adding an electrical circuit adds trade scope. Surround, trim, and mantel updates: standard backing plates cover the gap around the insert cleanly, while custom-cut surrounds, new hearth stone, or pairing the insert with a new [precast concrete](/mantels/contemporary) or [solid wood mantel](/mantels/wood-surrounds) changes the finish scope. Permits and local inspection: many California and Nevada jurisdictions require a mechanical/gas permit and final inspection, which our team coordinates as part of a turnkey install. The fastest way to get an accurate number for your home is to bring your five firebox measurements and a quick photo of your fireplace to a [consultation](/booking) or [request a project estimate](/estimate).",
      },
      {
        heading: "Frequently Asked Questions",
        body: "A few of the questions we hear most often from homeowners weighing a gas insert.",
      },
      {
        heading: "Can you put a gas fireplace insert in an existing fireplace?",
        body: "In many cases, yes, but your existing fireplace and chimney must be compatible with the insert's venting system and clearance requirements. A certified chimney inspection is the best way to confirm your flue can accept the correct liner and that the structure is in safe condition before you buy.",
      },
      {
        heading: "What are the disadvantages of a gas fireplace insert?",
        body: "The biggest downsides are how complex the project can get and the upfront cost, especially if you need venting, gas line work, electrical, or surround changes. In some California jurisdictions, permitting and air district rules can also limit certain configurations or add time to your install.",
      },
      {
        heading: "Are gas fireplace inserts worth the money?",
        body: "They can be, if you want a cleaner, more controllable heat source than an open fireplace and you plan to use it regularly. Value typically comes down to choosing the right unit for your space and avoiding rework from sizing, venting, or clearance mistakes.",
      },
      {
        heading: "What are the code and permit steps in California and Nevada that can delay a gas insert project?",
        body: "Most projects require permits, and timelines can vary by city, county, and local air district rules. Before you order equipment, confirm permit requirements, inspection steps, and any vent-free restrictions with your local building department and your installer.",
      },
      {
        heading: "How do I choose between a standing pilot and electronic ignition for a gas insert?",
        body: "A standing pilot can simplify how you operate the unit but uses a small amount of gas continuously, while electronic ignition reduces fuel use by lighting only when you need it. If you care about performance during outages, ask whether the unit can run on battery backup or requires household power to ignite and control.",
      },
      {
        heading: "What features should I compare beyond BTUs when selecting a specific model?",
        body: "Compare glass size and viewing area, how the flame looks, blower noise levels, thermostat or remote controls, and how the surround panels fit your opening. Also check warranty terms and whether you can get local service, since parts and support matter long after you install.",
      },
      {
        heading: "How do I plan my surround and mantel design so it stays compliant and looks proportional?",
        body: "Start with the insert's published clearance requirements, then design your mantel height, depth, and side legs around those constraints. If you are changing facing materials like tile or stone, confirm final dimensions with your installer so finish thickness does not create clearance or fit issues.",
      },
      {
        heading: "What determines the total installed cost of a gas fireplace insert?",
        body: "Turnkey cost depends on five factors: the insert model and size tier, chimney height and direct-vent liner length, whether gas and electrical lines already reach the firebox, any surround or mantel finish upgrades, and local permit/inspection requirements.",
      },
      {
        heading: "What five measurements do I need before shopping for a gas insert?",
        body: "Measure your front opening width, front opening height, firebox depth, rear wall width, and rear height. Because masonry fireboxes taper toward the back, rear width and depth often determine which insert size will fit.",
      },
      {
        heading: "Your Next Step Toward the Right Insert",
        body: "Choosing a gas fireplace insert comes down to five decisions: size, venting type, BTU output, fuel source, and who installs it. Get those right and you'll have an appliance that heats efficiently, looks proportional to your space, and meets code on the first inspection. Get one wrong and you're looking at returns, rework, or a unit that never quite performs the way you expected. If you're in California or Nevada and want to see inserts sized alongside mantels and surrounds in a real showroom setting, California Mantel & Fireplace has been helping homeowners and builders make these decisions since 1987. Our studio approach means you can evaluate proportions, clearances, and finishes together rather than guessing from spec sheets. [Browse our gas fireplace inserts](/fireplaces/gas-inserts), then [book a showroom consultation](/booking) before you commit to a unit.",
      },
      {
        cta: {
          heading: "Ready to choose your gas insert?",
          text: "Compare the gas inserts we carry, or book a consultation and we'll help you match the right size and model to your firebox.",
          buttons: [
            { label: "Book a Showroom Consultation", href: "/booking", variant: "primary" },
            { label: "Browse Gas Inserts", href: "/fireplaces/gas-inserts", variant: "secondary" },
          ],
        },
      },
    ],
  },
  {
    slug: "modern-fireplace-design-trends-2026",
    title: "Modern Fireplace Design Trends: 2026 Edition",
    excerpt:
      "Linear fireplaces, smart home integration, eco-conscious options, and bold new materials — here's what's shaping contemporary hearth design this year.",
    date: "April 28, 2026",
    author: "Natalie Casey",
    category: "Design Trends",
    content: [
      {
        body: "Gone are the days of bulky, ornate fireplaces that dominate a room with their traditional aesthetics. Today's fireplace designs emphasize sleek design, efficiency, and smart technology — and the 2026 lineup from California Mantel & Fireplace reflects exactly that.",
      },
      {
        heading: "Linear Fireplaces",
        body: "Horizontal flame configurations dominate modern spaces, offering minimalist aesthetics that integrate seamlessly into contemporary interiors. These units are frequently positioned beneath flat-screen televisions to create unified entertainment zones while maximizing wall space.",
      },
      {
        heading: "Smart Home Integration",
        body: "Advanced fireplace technology now enables remote control via smartphone apps and voice commands. Features include adjustable flame height, heat output scheduling, and integration with broader home automation systems — enhancing both convenience and energy management.",
      },
      {
        heading: "Eco-Conscious Options",
        body: "Gas and electric fireplaces provide cleaner alternatives to wood-burning units. Electric models produce zero emissions and require no venting, while gas options burn more efficiently than traditional fireplaces — potentially reducing heating costs and improving indoor air quality.",
      },
      {
        heading: "Indoor-Outdoor Connectivity",
        body: "Double-sided fireplaces and strategically positioned outdoor features blur the boundaries between interior and exterior living spaces, expanding usable square footage and creating cohesive design flow throughout properties.",
      },
      {
        heading: "Material Finishes",
        body: "Contemporary aesthetics favor large-format tiles, concrete, metal accents, and exotic wood veneers over traditional brick and stone — creating smooth, uninterrupted surfaces with minimal visual distraction.",
      },
    ],
  },
  {
    slug: "how-to-prep-your-fireplace-for-winter",
    title: "How to Prep Your Fireplace for Winter: A California Homeowner's Guide",
    excerpt:
      "Before you light that first spark of the season, your fireplace deserves a little attention. Here's your step-by-step winter-ready checklist.",
    date: "October 22, 2025",
    author: "April Anne Abundo",
    category: "Maintenance",
    content: [
      {
        body: "Even in sunny California, the cooler months invite us to gather by the fire and create cozy moments at home. But before you light that first spark of the season, your fireplace deserves a little attention. Whether you own a modern electric insert or a classic gas fireplace, taking the time to prepare it for winter ensures safety, efficiency, and comfort.",
      },
      {
        heading: "1. Start with a Thorough Inspection",
        body: "Before using your fireplace, inspect both the interior and exterior for signs of wear or buildup. Check for cracks or gaps in the firebox or mantel, debris or soot buildup around the insert, and any unusual odors or residue. If you notice anything unusual, contact a professional for inspection. For gas fireplaces, ensure your pilot light and gas lines are in good condition.",
      },
      {
        heading: "2. Clean the Glass and Mantel",
        body: "Over time, soot, dust, and film can cloud your fireplace glass and dull your mantel's finish. Use a fireplace-safe glass cleaner for a streak-free shine, and wipe your mantel with a soft, damp cloth and mild cleaner — avoid harsh chemicals, especially on wood or precast. Add a seasonal touch with décor like candles or garlands, but keep them clear of open flames.",
      },
      {
        heading: "3. Check Your Vents and Airflow",
        body: "Good ventilation is key to efficiency and safety. Make sure your vents and louvers are free of dust and obstructions. If you have a vented gas fireplace, ensure that exhaust pathways are clear to prevent carbon buildup. Even electric fireplaces need occasional dusting of their air intake vents for optimal performance.",
      },
      {
        heading: "4. Test Your Safety Devices",
        body: "Before you light up, test your smoke and carbon monoxide detectors. These small checks can make a big difference for your family's safety. Replace old batteries and ensure your detectors are within their service life — usually 5–10 years.",
      },
      {
        heading: "5. Add a Stylish Winter Update",
        body: "Winter is the perfect time to refresh your living space. Consider updating your fireplace area with a new mantel design or a custom surround to give your room a cozy, modern feel. From natural precast stone to sleek wood mantels, a small design upgrade can make your fireplace the centerpiece of your winter gatherings.",
      },
      {
        body: "\"A well-prepared fireplace isn't just about safety — it's about peace of mind.\" — California Mantel & Fireplace Team",
      },
    ],
  },
  {
    slug: "gas-vs-wood-fireplaces",
    title: "Gas vs. Wood Fireplaces: Which One Is Right for Your Home?",
    excerpt:
      "Gas fireplaces offer push-button convenience and efficiency. Wood delivers crackling authenticity. Here's how to decide which is right for you.",
    date: "May 28, 2019",
    author: "Justin Japhet Devera",
    category: "Buying Guide",
    content: [
      {
        body: "Choosing between a gas and wood fireplace is one of the most common decisions homeowners face. Both offer real warmth and ambiance — but they suit very different lifestyles. Here's what you need to know.",
      },
      {
        heading: "Gas Fireplaces: Convenient and Efficient",
        body: "Gas fireplaces offer homeowners an accessible heating solution. With just the push of a button, you can enjoy consistent heat and clean-burning flames. These units appeal to those seeking modern convenience and minimal upkeep — no wood storage, no ash removal, no mess.",
      },
      {
        heading: "Wood Fireplaces: Traditional and Authentic",
        body: "Traditional wood-burning options deliver the sensory experience many homeowners cherish. The crackling sound and natural aroma create a warm and inviting atmosphere — though this comes at the cost of greater maintenance requirements, including regular ash cleanup and chimney sweeping.",
      },
      {
        heading: "Key Differences at a Glance",
        body: "Energy efficiency: gas units generally outperform wood alternatives. Maintenance: gas requires significantly less ongoing care. Ambiance: wood provides authentic, classic warmth. Installation: both involve different ventilation and installation needs — your home's existing setup may favor one over the other.",
      },
      {
        heading: "Making Your Choice",
        body: "The best choice ultimately depends on your lifestyle, preferences, and how you plan to use your fireplace. Homeowners prioritizing ease of operation and clean living may favor gas, while those valuing a traditional, immersive fire experience should consider wood-burning options. Our team can walk you through both in person at any of our three California showrooms.",
      },
    ],
  },
  {
    slug: "how-to-maintain-your-gas-fireplace",
    title: "How to Maintain Your Gas Fireplace for Safe and Efficient Use",
    excerpt:
      "Routine maintenance keeps your fireplace operating safely and extends its lifespan. Here's what to clean, inspect, and when to call a professional.",
    date: "May 28, 2019",
    author: "Justin Japhet Devera",
    category: "Maintenance",
    content: [
      {
        heading: "Why Maintenance Matters",
        body: "Routine upkeep keeps your fireplace operating safely while maintaining optimal heat output. It also helps prevent costly repairs and extends the lifespan of your unit — making it one of the best investments of your time as a homeowner.",
      },
      {
        heading: "Basic Cleaning Tips",
        body: "Start by turning off your fireplace and allowing it to cool completely. Clean the glass panel using a non-abrasive cleaner and remove any dust or debris from the interior. A clean fireplace not only looks better — it performs better.",
      },
      {
        heading: "Inspect Key Components",
        body: "Check the burner, pilot light, and logs for any signs of wear or blockage. If you notice unusual odors or weak flames, it may be time for a professional inspection. Don't ignore small warning signs — they often indicate issues that are inexpensive to fix early and costly to ignore.",
      },
      {
        heading: "Schedule Professional Service",
        body: "Even with regular upkeep at home, it's recommended to have your fireplace serviced annually by a certified technician to ensure everything is functioning properly. Our team at California Mantel & Fireplace can help you schedule a service visit.",
      },
      {
        body: "Maintaining your gas fireplace improves performance and gives you the confidence that your home is safe and comfortable all season long.",
      },
    ],
  },
  {
    slug: "cosmo-vs-cosmo-gas-fireplace-or-gas-insert",
    title: "Cosmo vs. Cosmo: Is It a Gas Fireplace or a Gas Insert?",
    excerpt:
      "Two Heat & Glo products share the Cosmo name — one's a standalone gas fireplace, the other's a gas insert. Here's the quick answer, plus how to tell COSMO 42 from COSMOI30 and COSMOI35.",
    date: "August 21, 2026",
    author: "Natalie Casey",
    category: "Buying Guide",
    content: [
      {
        body: "Yes, we know — naming a fireplace and an insert almost the same thing is a little cruel. Heat & Glo's Cosmo lineup covers two different products: the Cosmo (marketed as COSMO 42 at its largest size) is a standalone gas fireplace, while the Cosmo Insert (COSMOI30 and COSMOI35) is a separate product that fits inside an existing fireplace. Quick answer: COSMO 42 = gas fireplace, built for new construction or a full replacement. COSMOI30 / COSMOI35 = gas insert, built to go inside a fireplace opening you already have. The rest of this guide covers how to tell them apart and which one fits your project.",
      },
      {
        heading: "Cosmo, the Gas Fireplace",
        body: "The Heat & Glo Cosmo is a direct-vent gas fireplace, built for spaces without an existing firebox — new construction, remodels opening up a wall, or replacing an old masonry fireplace entirely. It's sized for a smaller footprint than most linear fireplaces and comes in 32\", 36\", and 42\" widths — \"COSMO 42\" is the largest of the three. It includes TV-safe heat management, so it's a common pick when a television will be mounted directly above it. See the full [Heat & Glo lineup](/fireplaces/heat-and-glo) for sizing and specs.",
      },
      {
        heading: "Cosmo, the Gas Insert",
        body: "The Cosmo Insert is a different product built to fit inside an existing wood-burning fireplace opening, converting it to clean-burning gas usually with less construction than a full fireplace replacement — though venting, gas or electrical work, and finish trim are still typically part of the install. It comes in two sizes: COSMOI30, rated up to 27,000 BTU at up to 76% efficiency, fitting a firebox opening of at least 32\"W x 26\"H; and COSMOI35, rated up to 33,000 BTU at up to 78% efficiency, fitting a firebox opening of at least 37\"W x 27\"H. It shares the same contemporary look as the Cosmo fireplace — a black fluted glass interior, with crushed glass media available in eight colors — plus Wi-Fi-enabled IntelliFire Touch ignition. Full specs are on the [Cosmo gas insert page](/fireplaces/gas-inserts/cosmo).",
      },
      {
        heading: "Key Differences at a Glance",
        body: "The core question is whether you already have a fireplace opening. Building new, or fully replacing an old fireplace? That's the Cosmo fireplace (COSMO 42, or the 32\"/36\" sizes). Have an existing wood-burning fireplace you want converted to gas? That's the Cosmo Insert, sized to your opening (COSMOI30 or COSMOI35). Both share the same modern glass-forward styling, so the deciding factor is almost always what's already in the wall, not the look.",
      },
      {
        heading: "Which One Should You Choose?",
        body: "If you're unsure which one your project needs, the fastest way to know is your firebox opening. No existing opening, or a full teardown-and-rebuild? That's Cosmo fireplace territory. Existing masonry fireplace you want to keep and convert? Measure the opening and compare it against the insert's 32\"x26\" (COSMOI30) or 37\"x27\" (COSMOI35) minimums. Our team can confirm the right fit in person — as currently listed, the Cosmo fireplace and the COSMOI35 insert are displayed at all three of our [showrooms](/showrooms), and the COSMOI30 is displayed in Anaheim.",
      },
      {
        heading: "Frequently Asked Questions",
        body: "Is COSMO 42 an insert? No — it's a standalone gas fireplace, the 42\" size in the Cosmo fireplace lineup. What does COSMOI30 mean? It's the 30\" size of the Cosmo gas insert, the version built to fit inside an existing fireplace opening. Which one can I see in a showroom? As currently listed, the Cosmo fireplace and COSMOI35 insert are on display in Anaheim, Dublin, and Sacramento, with COSMOI30 on display in Anaheim — always worth a quick call to confirm before you drive over, since floor units do rotate.",
      },
      {
        body: "Ready to see them side by side? [Visit a showroom](/showrooms), or start with a [guided project estimate](/instant-estimate) online.",
      },
    ],
  },
  {
    slug: "precast-mantel-manufacturing-california",
    title: "Precast Mantel Manufacturing in California: What to Know",
    excerpt:
      "Learn how California-manufactured precast concrete mantels are molded, cured, and hand-finished — plus how to compare precast vs. solid wood, check clearances, and plan installation.",
    date: "December 28, 2026",
    author: "Natalie Casey",
    category: "Mantels & Craftsmanship",
    content: [
      {
        body: "A precast mantel can make or break the look of a fireplace wall, yet most buyers spend more time picking paint colors than understanding what they're actually mounting above the firebox. The difference between a mantel that anchors a room and one that looks like an afterthought comes down to how it was made and whether anyone checked the proportions before it shipped.",
      },
      {
        body: "According to [IBISWorld](https://www.ibisworld.com/united-states/industry/california/precast-concrete-manufacturing/14620/), California's precast concrete manufacturing industry has grown in line with the national industry over the five years to 2026. Fireplace mantels are a specialized slice of that industry, and many homeowners and designers look to precast for the look of stone without the sourcing and lead time of quarried slabs. Below, you'll find a complete walkthrough of how precast mantels are designed, manufactured, and installed across California and Nevada, along with guidance on choosing between precast and wood, getting proportions right, and working with a manufacturer that actually builds what it sells.",
      },
      {
        image: {
          src: "/projects/audited-new-construction/05-29124-pitcairn-old-world-kingsbury.webp",
          alt: "Pitcairn precast concrete fireplace mantel finished in Old World Kingsbury installed in a California living room",
        },
      },
      {
        list: {
          heading: "Key Points",
          items: [
            "A precast mantel from California Mantel & Fireplace is precast concrete (often called cast stone), cast in a mold, reinforced, cured, and hand-finished at our Sacramento facility before delivery. It achieves a stone-like aesthetic with a more manageable weight than quarried limestone or marble, while avoiding the risk of natural fissures that can crack during transport.",
            "Non-combustible precast mantels can sit closer to a firebox opening than wood, which must maintain combustible clearances, which can make precast a good fit for high-output gas inserts and tighter proportions. Every appliance still has manufacturer-specified clearances that you must verify regardless of material.",
            "Size your mantel proportions to relate to the firebox opening rather than the wall. As a starting point, legs often run roughly one-fifth the width of the firebox opening, header depth slightly taller than leg width, and shelf projection commonly 5 to 8 inches. Ceiling height also dictates whether a surround will feel oppressive or disappear.",
            "California's seismic requirements mean a heavy precast surround needs proper anchoring with blocking behind the drywall and structural fasteners into framing, not drywall anchors. Sometimes steel brackets are necessary.",
            "Custom precast becomes the better route when a firebox opening is non-standard, a wall has an unusual offset, or you want specific period details, since stock profiles are designed for common firebox sizes and may not suit wraparound linear fireboxes or precise integration with adjacent stone or tile work.",
            "Working with a manufacturer that has its own showrooms lets you see how light plays across surface texture, hold finish samples next to your flooring or wall color, and talk directly to the people who build the product, catching mismatches before they become installed mistakes that are expensive to fix after a heavy piece has shipped.",
          ],
        },
      },
      {
        heading: "What Is a Precast Mantel?",
        body: "A precast mantel from California Mantel & Fireplace is a precast concrete fireplace surround, shelf, or beam. It is cast in a mold at our Sacramento facility, reinforced, cured under controlled conditions, and hand-finished before it ever reaches a job site.",
      },
      {
        body: "The term \"precast\" simply means the piece was formed in a mold rather than poured or carved in place.",
      },
      {
        body: "\"Cast stone\" is the name often used for architectural precast concrete manufactured to mimic the look of natural limestone or marble. A cast stone mantel is a precast concrete mantel.",
      },
      {
        heading: "How Precast Differs from Natural Stone",
        body: "Natural stone mantels are milled from quarried slabs. They're beautiful, and they're heavy.",
      },
      {
        body: "A limestone surround can weigh several hundred pounds, may require added structural support, and can take weeks to source in the exact vein pattern a designer wants.",
      },
      {
        body: "Precast concrete achieves a similar aesthetic at a more manageable weight for residential framing. Because the mix is cast in molds, manufacturers control color, texture, and profile with much more consistency than a quarry can offer.",
      },
      {
        body: "You also skip the risk of natural fissures that can crack during transport or while you install.",
      },
      {
        heading: "How Precast Fireplace Mantels Are Manufactured Step by Step",
        body: "Most catalog retailers sell mantels they've never touched. Understanding how these pieces are actually made helps you evaluate quality before you commit.",
      },
      {
        heading: "Design Approval and Mold Creation",
        body: "Every precast mantel starts with a profile. For stock designs, the mold already exists. Our catalog covers more than 100 proven [contemporary](/mantels/contemporary) and [traditional](/mantels/traditional) profiles.",
      },
      {
        body: "For custom work, the process begins with a drawing or CAD file that captures the leg width, header depth, shelf projection, and any decorative detail like corbels or dentil molding.",
      },
      {
        body: "Once you approve the profile, the mold is prepared. Mold quality dictates surface detail.",
      },
      {
        body: "A well-made mold captures textures fine enough to pass for hand-carved limestone at arm's length.",
      },
      {
        heading: "Casting, Curing, and Reinforcement",
        body: "The mold is filled with the concrete mix. Reinforcement is added where the piece needs tensile strength, and the mix is consolidated to remove air pockets that would show up as pinholes on the finished face.",
      },
      {
        body: "Curing happens under controlled conditions.",
      },
      {
        body: "Rush this stage and you risk hairline cracks months after you install. A responsible manufacturer holds pieces for the full cure before finishing and shipping.",
      },
      {
        heading: "Finishing, Color Matching, and QC",
        body: "After demolding, each piece gets hand-finished. That means filling any minor surface imperfections, finishing edges, and applying color and texture.",
      },
      {
        body: "California Mantel & Fireplace offers 10 base colors across up to four hand-applied surface finishes: Smooth, Old World, Stone World, and Travertine. Subtle artisan variation is part of the look. You can compare them on our [colors and finishes](/mantels/colors-finishes) page.",
      },
      {
        body: "Quality control checks dimensions against your original spec, verifies color consistency across multi-piece surrounds, and confirms that mounting points are correct before a mantel leaves our Sacramento facility. California Mantel & Fireplace has manufactured precast and wood mantels in-house since 1987, treating each mantel as a studio piece rather than a commodity casting.",
      },
      {
        heading: "Precast Mantels vs. Wood Mantels: When to Choose Each",
        body: "This is a question of context.",
      },
      {
        heading: "Where Precast Makes More Sense",
        body: "Precast handles heat better. Non-combustible materials can sit closer to a firebox opening, which gives you tighter proportions and a more integrated look.",
      },
      {
        body: "If you're pairing the mantel with a high-output [gas insert](/fireplaces/gas-inserts) or [built-in gas fireplace](/fireplaces/gas), precast avoids the combustible-clearance limits that come with wood, though the appliance manual still sets the rules.",
      },
      {
        body: "It also excels at mimicking architectural stone. A precast surround finished to look like aged limestone fits a Mediterranean or traditional California home without the structural demands of real stone.",
      },
      {
        body: "And for [outdoor fireplaces](/fireplaces/outdoor), precast resists UV and moisture far better than most wood species.",
      },
      {
        heading: "Where Wood Makes More Sense",
        body: "A wood beam above a rustic firebox carries a warmth that precast can't replicate. Wood is also the right call for shelves mounted well above the firebox on a feature wall where clearance isn't a concern.",
      },
      {
        body: "If you're drawn to a specific grain pattern or a hand-hewn texture, wood delivers an organic quality. We build solid wood surrounds and beams in Oak, Pecan, Maple, and Beech, with stain or paint finishes.",
      },
      {
        body: "California Mantel manufactures [solid wood surrounds](/mantels/wood-surrounds) alongside our [precast concrete mantels](/mantels), plus both wood and precast [fireplace beams](/mantels/beams), so you don't have to choose a different vendor when your project calls for timber instead of stone.",
      },
      {
        table: {
          headers: ["Factor", "Precast concrete", "Solid wood"],
          rows: [
            [
              "Heat resistance",
              "Non-combustible; closer placement may be allowed",
              "Combustible; must maintain clearance to combustibles",
            ],
            ["Weight", "Moderate (usually less than natural stone)", "Light to moderate depending on species"],
            ["Aesthetic range", "Stone, limestone, and concrete finishes", "Grain, stain, and paint finishes"],
            ["Outdoor suitability", "Strong UV and moisture resistance", "Needs sealing; fewer species work well"],
            ["Customization", "Profile, color, and texture", "Species, profile, stain, and paint"],
          ],
        },
      },
      {
        body: "If you're weighing your fireplace appliance options alongside the mantel decision, understanding [how to choose a gas fireplace insert](/insights/how-to-choose-a-gas-fireplace-insert) will help you lock down clearance requirements before you finalize a mantel material.",
      },
      {
        gallery: {
          heading: "California-Manufactured Precast Mantels in Real Homes",
          images: [
            {
              src: "/projects/audited-new-construction/31-26077-padthaway-smooth-pebble-beach.webp",
              alt: "Padthaway precast concrete mantel in Smooth Pebble Beach finish",
              caption: "Padthaway precast concrete surround in Smooth Pebble Beach",
            },
            {
              src: "/projects/audited-new-construction/32-26077-tonso-smooth-bianco.webp",
              alt: "Tonso precast concrete mantel in Smooth Bianco finish",
              caption: "Tonso precast concrete surround in Smooth Bianco",
            },
            {
              src: "/projects/audited-before-after/30-26363-heat-and-glo-8kx-tg-with-custom-precast-surround-paint-grade-after.webp",
              alt: "Custom precast concrete fireplace surround paired with a Heat & Glo 8KX gas fireplace",
              caption: "Custom precast surround paired with a Heat & Glo 8KX gas fireplace",
            },
          ],
        },
      },
      {
        heading: "Getting Proportion, Finish, and Appliance Clearances Right",
        body: "A mantel that's technically well-made can still look wrong if the proportions fight the room. So how do you size it correctly?",
      },
      {
        heading: "Proportion Rules That Actually Work",
        body: "The mantel surround should relate to the firebox opening. A common starting point is legs that are roughly one-fifth the width of the firebox opening, and a header depth that's slightly taller than the leg width.",
      },
      {
        body: "Shelf projection usually ranges from 5 to 8 inches for a standard living room.",
      },
      {
        body: "Ceiling height matters too. An 8-foot ceiling calls for a more restrained surround than a taller wall. On a two-story great room wall, consider an [overmantel](/mantels/overmantels) so the fireplace holds visual weight.",
      },
      {
        body: "Oversized mantels in low-ceiling rooms feel oppressive. Undersized mantels on tall walls disappear.",
      },
      {
        heading: "Choosing a Finish That Holds Up",
        body: "Compare all 10 base colors and four surface textures (Smooth, Old World, Stone World, and Travertine) in person, because texture and color read differently in natural light than on a screen.",
      },
      {
        body: "Current California design trends lean toward lighter finishes. If you're tracking what's popular in the state right now, the overview of [modern fireplace design trends for 2026](/insights/modern-fireplace-design-trends-2026) covers the shift toward lighter stone tones and cleaner profiles.",
      },
      {
        image: {
          src: "/projects/audited-before-after/08-29038-barossa-old-world-bianco-after.webp",
          alt: "Barossa precast concrete fireplace surround finished in Old World Bianco",
        },
      },
      {
        heading: "Appliance Clearance Basics",
        body: "Every fireplace appliance has a manufacturer-specified clearance to combustible materials. Non-combustible precast can typically sit closer to the opening than wood, but \"non-combustible\" doesn't mean \"zero clearance.\"",
      },
      {
        body: "Always check the appliance manual first.",
      },
      {
        body: "California and Nevada local jurisdictions (known as Authorities Having Jurisdiction, or AHJs) enforce the applicable building codes during plan checks and inspection. We always recommend you confirm clearances with both the appliance manufacturer and your local building department before you order. We verify appliance specs alongside the mantel CAD before anything goes into production.",
      },
      {
        heading: "Custom Precast Mantels vs. Stock: Which Fits Your Project?",
        body: "If a catalog profile fits your firebox dimensions and your design intent, there's no reason to go custom.",
      },
      {
        body: "But stock profiles are designed for common firebox sizes. When your opening is non-standard, your wall has an unusual offset, or you want a specific corbel detail, custom is usually the better route.",
      },
      {
        heading: "When Custom Is Worth It",
        body: "Custom precast makes sense when you need a surround that wraps an oversized linear firebox, when the room's architecture demands a specific period style, or when you need the mantel to integrate with adjacent stone or tile work at precise dimensions.",
      },
      {
        body: "The custom process at California Mantel starts with a consultation (in a showroom, virtually, or by scheduled appointment), moves through design approval and mold preparation, and ends with a finished piece built to your specs.",
      },
      {
        body: "Lead times for custom work typically run longer than stock, so plan accordingly, especially for new construction timelines.",
      },
      {
        body: "For designers working on modern fireplace concepts, custom precast is often the path to the clean, minimal surrounds that pair with contemporary linear fireboxes. The overview of [modern fireplace design trends](/insights/modern-fireplace-design-trends-2026) shows how these profiles continue to evolve.",
      },
      {
        heading: "California and Nevada Installation and Code Realities",
        body: "California and Nevada share some code foundations but can differ on local enforcement. Here's what you should know at a high level.",
      },
      {
        body: "California adopts the California Building Code (CBC), which layers state amendments on top of the International Building Code. Nevada jurisdictions generally follow the IBC, with local amendments. In both states, your local AHJ has the final say on whether your mantel installation passes inspection.",
      },
      {
        heading: "Seismic and Mounting Considerations",
        body: "California's seismic requirements mean heavy wall-mounted elements need proper anchoring. A heavy precast surround can't hang on drywall anchors alone.",
      },
      {
        body: "Blocking behind the drywall and structural fasteners into framing are part of the job, and sometimes steel brackets are needed.",
      },
      {
        body: "This is another area where working with a manufacturer who also handles installation pays off. Working with a manufacturer that also installs with its own licensed, factory-trained crews helps ensure the framing, anchoring, and appliance clearances all match the exact piece built for your home. Getting mounting details right the first time avoids expensive rework.",
      },
      {
        heading: "Why a Manufacturer with a Showroom Beats Catalog-Only Retailers",
        body: "You can order a precast mantel from a website and have it crated to your door. Plenty of people do.",
      },
      {
        body: "But here's what you give up.",
      },
      {
        body: "You can't touch the finish. You can't see how light plays across the surface texture.",
      },
      {
        body: "You can't hold a finish sample next to your flooring or wall color. And if something about the proportion feels off when it arrives, your options are limited to returning a heavy shipment.",
      },
      {
        heading: "The Studio Advantage",
        body: "A showroom connected to the manufacturing operation lets you see and touch finishes, review samples, and talk directly to the people who build the product.",
      },
      {
        body: "You can bring your tile samples, your stone selections, your floor stain. That kind of coordination catches mismatches before they become installed mistakes.",
      },
      {
        body: "You can walk into our [Sacramento](/showrooms/sacramento) and [Anaheim](/showrooms/anaheim) showrooms. Our [Dublin](/showrooms/dublin) showroom is appointment-only, so the Dublin team offers virtual consultations and scheduled in-person visits. Because we both manufacture and install, consultations cover the full scope.",
      },
      {
        body: "Design, material, proportion, appliance compatibility, and mounting all get addressed. That's a different experience from picking an SKU out of a PDF catalog and hoping for the best.",
      },
      {
        body: "For homeowners also prepping the fireplace itself for the season ahead, the guide on [how to prep your fireplace for winter](/insights/how-to-prep-your-fireplace-for-winter) pairs well with a mantel upgrade.",
      },
      {
        heading: "Frequently Asked Questions",
        body: "A few of the questions we hear most often about precast concrete mantels.",
      },
      {
        heading: "What is a precast concrete mantel?",
        body: "A precast concrete mantel (cast stone) is a fireplace surround, shelf, or beam cast in a workshop mold, reinforced, cured under controlled conditions, and hand-finished before delivery.",
      },
      {
        heading: "Is precast concrete better than solid wood for a fireplace mantel?",
        body: "Neither is universally \"better.\" It depends on heat clearances and style. Precast concrete is non-combustible and excels with high-heat gas appliances, outdoor fireplaces, and stone-inspired interiors. Solid wood (such as Oak, Pecan, Maple, or Beech) excels when you want natural grain, custom stain or paint, and your appliance clearances allow combustible materials.",
      },
      {
        heading: "What colors and textures are available for California Mantel precast surrounds?",
        body: "California Mantel & Fireplace offers 10 precast base colors in up to four hand-applied finishes: Smooth, Old World, Stone World, and Travertine.",
      },
      {
        heading: "Do precast mantels still have clearance rules?",
        body: "Yes. Even though precast concrete is non-combustible, every gas, electric, or wood fireplace has manufacturer-specified framing and facing clearances that must be followed alongside local California or Nevada building codes.",
      },
      {
        heading: "How are heavy precast mantels anchored in California homes?",
        body: "Heavy precast surrounds require solid framing blocking and structural fasteners anchored into studs or framing members, not drywall anchors, to meet California seismic and safety standards.",
      },
      {
        heading: "Can I customize a precast mantel to fit a non-standard fireplace opening?",
        body: "Yes. Because we manufacture in-house in California, we can size surrounds to non-standard firebox openings, coordinate with tile or stone veneer build-ups, and verify fit against CAD drawings before casting.",
      },
      {
        heading: "Are fireplace mantels still in style?",
        body: "Yes, mantels remain a popular way to visually anchor a fireplace wall and add architectural detail. Current preference often leans toward cleaner profiles and lighter stone tones, especially in newer California homes.",
      },
      {
        heading: "How should I plan for delivery and access when ordering a heavy precast mantel in California or Nevada?",
        body: "Confirm the full weight, crate dimensions, and whether a liftgate is needed, then map the path from curb to final placement. For tight access, stairs, or finished flooring, ask about onsite handling and staging before mounting day.",
      },
      {
        heading: "What should I ask a precast mantel manufacturer to verify quality before I place an order?",
        body: "Ask how they reinforce the piece, how long they cure it, how they apply the finish, and what tolerances they hold for critical dimensions like opening width and shelf projection. Also ask how they match color across multi-piece surrounds, what their QC checklist includes, and what happens if a piece arrives out of spec or damaged.",
      },
      {
        heading: "How do I coordinate a precast mantel with tile, stone veneer, or drywall so the final reveal lines look intentional?",
        body: "Get finish samples early and confirm build-ups for tile thickness, mortar, backer board, and any veneer returns before you approve final dimensions. A quick elevation drawing with exact reference points for grout lines, outlets, and trim edges helps you avoid awkward gaps, uneven reveals, or last-minute field cuts.",
      },
      {
        heading: "Match Your Mantel to Your Fireplace and Your Room",
        body: "A precast mantel sits at the intersection of structural engineering, fire safety, and interior design. Getting it right means understanding how the piece is made, how it meets code, and whether it fits the proportions and style of your room.",
      },
      {
        body: "Getting it wrong means living with a compromise you'll notice every time you sit down.",
      },
      {
        body: "Start by confirming clearances for your specific appliance. Then choose the material and finish that match your design intent.",
      },
      {
        body: "Work with someone who builds what they sell, so you can see samples, ask questions, and coordinate installation before the piece ships.",
      },
      {
        heading: "Building the Right Fireplace Wall Starts with the Right Manufacturer",
        body: "California Mantel & Fireplace has manufactured precast and wood mantels in California since 1987. If you're a homeowner, builder, or designer working on a project in California or Nevada, visit our Sacramento or Anaheim showroom, book a virtual or scheduled consultation with our Dublin team, or [schedule a consultation online](/booking) to start with proportion, finish, and real answers instead of catalog guesswork.",
      },
      {
        cta: {
          heading: "Ready to design your precast or wood mantel?",
          text: "Browse our California-manufactured mantel collections or schedule a consultation to review finishes, sizing, and fireplace clearances with our team.",
          buttons: [
            { label: "Book a Consultation", href: "/booking", variant: "primary" },
            { label: "Explore Mantel Collections", href: "/mantels", variant: "secondary" },
          ],
        },
      },
    ],
  },
  {
    slug: "fireplace-mantel-buyers-guide",
    title: "Fireplace Mantel Buyer's Guide: Precast Concrete vs. Solid Wood, Sizing & Clearances",
    excerpt:
      "How to choose the right fireplace mantel for a California home — comparing precast concrete surrounds, solid wood mantels, and beams, plus sizing rules, clearances, and finish selection.",
    date: "December 28, 2026",
    author: "Natalie Casey",
    category: "Buying Guide",
    content: [
      {
        body: "A fireplace mantel sets the architectural tone for the entire room. Choose the right material and proportion, and the fireplace feels like it was always meant to be there. Choose the wrong depth, height, or clearance — and you end up with a surround that looks undersized, clashes with the hearth, or fails inspection. This buyer's guide walks through the four decisions every homeowner, designer, or builder faces when selecting a mantel: style & format, material (precast concrete vs. solid wood), sizing & proportion, and clearances & installation.",
      },
      {
        image: {
          src: "/projects/audited-new-construction/13-25396-heat-and-glo-true-42-tranquil-greige-with-padthaway-stone-worl.webp",
          alt: "Padthaway precast concrete fireplace mantel framing a Heat & Glo True 42 gas fireplace",
        },
      },
      {
        heading: "Step 1: Choose Your Mantel Format",
        body: "Before comparing colors or profiles, decide which structural format fits your wall and ceiling height. Full mantel surrounds (legs, header, and shelf) are the classic architectural frame around a firebox opening, available in clean [contemporary](/mantels/contemporary) profiles or detailed [traditional](/mantels/traditional) styles (Classical, French, and Ornate). Fireplace beams (floating shelves) place a single horizontal beam above the opening — ideal over tile, stone, brick, or plaster walls where you want warmth without full side legs; California Mantel & Fireplace offers both solid wood beams and wood-look precast concrete beams in our [Beams & Thoroughbred Collection](/mantels/beams). Overmantels are full-height surrounds that extend toward the ceiling to anchor tall great rooms and two-story walls — explore [overmantels](/mantels/overmantels). And a matching [precast concrete hearth](/mantels/hearths) ties the floor transition together cleanly and protects flooring in front of the firebox.",
      },
      {
        heading: "Step 2: Compare Materials — Precast Concrete vs. Solid Wood",
        body: "At California Mantel & Fireplace, we manufacture two core materials in-house in California: precast concrete (cast stone) and solid wood (Oak, Pecan, Maple, and Beech). Precast concrete (cast stone) is non-combustible, offers crisp architectural detail, and comes in 10 base colors with up to four hand-applied finishes (Smooth, Old World, Stone World, Travertine) — ideal for modern clean-line surrounds, traditional stone-look formal rooms, tighter heat clearances around high-output [gas fireplaces](/fireplaces/gas) and [gas inserts](/fireplaces/gas-inserts), and [outdoor fireplaces](/fireplaces/outdoor). Solid wood surrounds & beams deliver real hardwood grain in Oak, Pecan, Maple, or Beech, delivered unfinished so it can be stained or painted on site to match cabinetry, trim, or flooring — combustible, so it must respect the fireplace manufacturer's wood-clearance chart; explore [wood surrounds](/mantels/wood-surrounds). Want the visual warmth of a timber beam directly above a high-heat gas fireplace where combustible wood cannot sit low enough? A non-combustible wood-look precast beam gives you the timber look while keeping heat clearances compliant.",
      },
      {
        gallery: {
          heading: "Precast Concrete Surrounds, Solid Wood Mantels & Beams",
          images: [
            {
              src: "/projects/audited-new-construction/32-26077-tonso-smooth-bianco.webp",
              alt: "Tonso contemporary precast concrete mantel surround in Smooth Bianco",
              caption: "Precast Concrete Surround — Tonso in Smooth Bianco",
            },
            {
              src: "/mantels/wood-surrounds-room-scene.webp",
              alt: "Solid wood fireplace mantel surround installed in a bright living room",
              caption: "Solid Wood Surround — warm architectural trim and grain",
            },
            {
              src: "/projects/audited-new-construction/34-22871-sl-9x-ift-s-and-darlinghurst-beam-paint-grade.webp",
              alt: "Darlinghurst fireplace beam installed above a Heat & Glo SL-9X gas fireplace",
              caption: "Fireplace Beam — Darlinghurst beam above a direct-vent gas fireplace",
            },
          ],
        },
      },
      {
        heading: "Step 3: Get Sizing & Proportion Right",
        body: "The most common mantel mistake is sizing to the room wall while ignoring the firebox opening. Always measure your firebox opening first. Firebox opening width & height: your mantel's inner opening must align cleanly with the fireplace's required facing material (tile, stone, or precast return) and never block louvers, air intakes, or service panels. Overall width & wall balance: a full surround typically extends beyond the firebox opening on both sides so the legs feel grounded — not skinny; for floating beams, extending several inches past each side of the firebox opening creates balanced visual weight. Shelf depth (projection): standard living-room shelves commonly project 5 to 8 inches — deep enough for framed art or seasonal decor without encroaching on walkways or violating heat-clearance projections. Ceiling height: standard 8- to 9-foot ceilings suit crisp surrounds or beams; 10-foot and taller walls often benefit from taller headers or an [overmantel](/mantels/overmantels). Need a quick starting point? Use the interactive size filter on our [Mantels](/mantels) page to narrow profiles by your fireplace opening width.",
      },
      {
        image: {
          src: "/projects/audited-before-after/26-28390-sydney-mantel-cap-paint-grade-after.webp",
          alt: "Sydney paint-grade solid wood mantel cap installed over a remodeled fireplace",
        },
      },
      {
        heading: "Step 4: Check Clearances Before Ordering",
        body: "Every fireplace — whether a [built-in gas fireplace](/fireplaces/gas), a [gas insert](/fireplaces/gas-inserts), an [electric fireplace](/fireplaces/electric), or a masonry wood-burning hearth — publishes an exact clearance diagram in its installation manual. Combustible clearances (solid wood): the deeper a wood shelf projects from the wall, the higher it generally must sit above the firebox opening — always verify the exact height-vs.-depth chart for your specific appliance model. Non-combustible clearances (precast concrete): precast concrete does not burn, which unlocks lower shelf heights and tighter surround returns — especially helpful when mounting a TV above the mantel — though \"non-combustible\" does not mean you can block heat-management vents or ignore appliance framing rules. Electric fireplaces: because electric units produce no combustion exhaust and stay cool at the glass, clearances are much more flexible — making both solid wood and precast mantels easy to pair.",
      },
      {
        heading: "Step 5: Finishes, Custom California Manufacturing & Installation",
        body: "Seeing finish samples next to your actual flooring, paint, and tile eliminates guesswork. Compare our 10 precast base colors and four hand-applied finishes on our [Colors & Finishes](/mantels/colors-finishes) page, and see our four solid wood species (Oak, Pecan, Maple, Beech) on any wood surround product page. Because California Mantel & Fireplace has manufactured mantels in California since 1987, we can match stock profiles or tailor dimensions to custom openings and stone/tile returns — and our own licensed crews handle structural blocking, seismic anchoring, and final installation across California and Nevada. Visit our [Sacramento](/showrooms/sacramento) or [Anaheim](/showrooms/anaheim) showrooms to see samples in person, or book a virtual consultation (with scheduled in-person visits by request) through our [Dublin](/showrooms/dublin) team. Looking for current room inspiration? Check out [modern fireplace design trends for 2026](/insights/modern-fireplace-design-trends-2026).",
      },
      {
        heading: "Frequently Asked Questions",
        body: "A few of the questions we hear most often from homeowners choosing a fireplace mantel.",
      },
      {
        heading: "What are the main types of fireplace mantels?",
        body: "The four main formats are full mantel surrounds (legs, header, and shelf), floating fireplace beams, full-height overmantels for tall walls, and coordinating hearth slabs.",
      },
      {
        heading: "Should I choose a precast concrete mantel or a solid wood mantel?",
        body: "Choose precast concrete when you want a stone or clean architectural finish, tighter non-combustible clearances around a gas fireplace, or outdoor durability. Choose solid wood (Oak, Pecan, Maple, or Beech) when you want natural grain or a custom stain/paint finish and your appliance clearances allow combustible materials.",
      },
      {
        heading: "How wide should a fireplace mantel be compared to the firebox?",
        body: "A mantel should be sized to the firebox opening first, extending cleanly beyond both sides of the opening so the legs or beam look proportional while respecting the fireplace manufacturer's facing and clearance specs.",
      },
      {
        heading: "How high does a mantel need to be above a fireplace?",
        body: "Required height depends on the specific fireplace model, whether the mantel is combustible (wood) or non-combustible (precast concrete), and how far the shelf projects from the wall. Always confirm with the appliance installation manual before ordering.",
      },
      {
        heading: "Can I mount a TV above a fireplace mantel?",
        body: "Often yes, depending on the fireplace's heat-management options, the mantel material and depth, and the TV manufacturer's temperature limits. Pairing a non-combustible precast surround or beam with a properly specified gas or electric fireplace makes TV placement much easier to plan cleanly.",
      },
      {
        heading: "Does California Mantel & Fireplace manufacture custom mantel sizes?",
        body: "Yes. We manufacture precast concrete and solid wood mantels in-house in California and can size surrounds and beams to fit standard or custom fireplace openings, backed by CAD drawings and licensed in-house installation.",
      },
      {
        cta: {
          heading: "Find the right mantel for your fireplace",
          text: "Browse our precast concrete and solid wood collections, or book a consultation and we'll verify sizing, finishes, and clearances for your exact firebox.",
          buttons: [
            { label: "Book a Consultation", href: "/booking", variant: "primary" },
            { label: "Browse All Mantels", href: "/mantels", variant: "secondary" },
          ],
        },
      },
    ],
  },
];

// AEO/SEO structured data for "how-to-choose-a-gas-fireplace-insert" only, approved by
// Natalie Casey. Kept separate from `insightPosts` (rather than inline) so it's easy to
// see this is a one-off addition, not a pattern to replicate on every post.
const gasFireplaceInsertJsonLd: object[] = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert",
    },
    headline: "Choose a Gas Fireplace Insert: Size, BTU, Venting",
    description:
      "Learn how to choose the right gas fireplace insert for your existing firebox. Measure correctly, meet CA/NV codes, and know when to involve a specialist.",
    image: [
      "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert/measure-firebox.webp",
      "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert/living-room-insert.webp",
      "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert/insert-closeup.webp",
    ],
    datePublished: "2026-09-02",
    author: {
      "@type": "Person",
      name: "Natalie Casey",
    },
    publisher: {
      "@type": "Organization",
      name: "California Mantel & Fireplace",
      url: "https://www.calmantel.com/",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Measure Your Fireplace Opening for a Gas Insert",
    description:
      "Before shopping for a gas insert, take five key measurements of your existing firebox to ensure a proper fit and avoid costly mistakes.",
    tool: [
      {
        "@type": "HowToTool",
        name: "Tape measure",
      },
    ],
    step: [
      {
        "@type": "HowToStep",
        name: "Measure Front Width",
        text: "Measure across the widest point at the front opening of the firebox.",
        url: "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert#how-to-measure-for-a-gas-fireplace-insert",
      },
      {
        "@type": "HowToStep",
        name: "Measure Rear Width",
        text: "Measure across the back wall inside the firebox. This is typically smaller than the front width as most fireboxes taper.",
        url: "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert#how-to-measure-for-a-gas-fireplace-insert",
      },
      {
        "@type": "HowToStep",
        name: "Measure Opening Height",
        text: "Measure from the hearth floor to the top of the opening at the center.",
        url: "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert#how-to-measure-for-a-gas-fireplace-insert",
      },
      {
        "@type": "HowToStep",
        name: "Measure Firebox Depth",
        text: "Measure from the front face of the fireplace opening straight back to the rear wall.",
        url: "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert#how-to-measure-for-a-gas-fireplace-insert",
      },
      {
        "@type": "HowToStep",
        name: "Measure Hearth Depth",
        text: "Measure from the front of the fireplace opening outward to the edge of the hearth.",
        url: "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert#how-to-measure-for-a-gas-fireplace-insert",
      },
      {
        "@type": "HowToStep",
        name: "Confirm Mantel Clearances",
        text: "Check the insert's documentation for its required minimum clearances to combustible materials, like a wood mantel, to ensure a safe and code-compliant installation.",
        url: "https://www.calmantel.com/insights/how-to-choose-a-gas-fireplace-insert#clearance-and-mantel-considerations",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can you put a gas fireplace insert in an existing fireplace?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In many cases, yes, but the existing fireplace and chimney must be compatible with the insert’s venting system and clearance requirements. A certified chimney inspection is the best way to confirm the flue can accept the correct liner and that the structure is in safe condition before you buy.",
        },
      },
      {
        "@type": "Question",
        name: "What are the disadvantages of a gas fireplace insert?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The biggest downsides are project complexity and upfront cost, especially if venting, gas line work, electrical, or surround modifications are needed. In some California jurisdictions, permitting and air district rules can also limit certain configurations or add time to the install.",
        },
      },
      {
        "@type": "Question",
        name: "Are gas fireplace inserts worth the money?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "They can be, if you want a cleaner, more controllable heat source than an open fireplace and you plan to use it regularly. Value typically comes down to choosing the right unit for your space and avoiding rework from sizing, venting, or clearance mistakes.",
        },
      },
      {
        "@type": "Question",
        name: "What are the code and permit steps in California and Nevada that can delay a gas insert project?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most projects require permits, and timelines can vary by city, county, and local air district rules. Before ordering equipment, confirm permit requirements, inspection steps, and any vent-free restrictions with your local building department and your installer.",
        },
      },
      {
        "@type": "Question",
        name: "How do I choose between a standing pilot and electronic ignition for a gas insert?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A standing pilot can simplify operation but uses a small amount of gas continuously, while electronic ignition reduces fuel use by lighting only when needed. If you care about performance during outages, ask whether the unit can run on battery backup or requires household power for ignition and controls.",
        },
      },
      {
        "@type": "Question",
        name: "What features should I compare beyond BTUs when selecting a specific model?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Compare glass size and viewing area, flame presentation, blower noise levels, thermostat or remote controls, and how the surround panels fit your opening. Also check warranty terms and availability of local service, since parts and support matter long after installation day.",
        },
      },
      {
        "@type": "Question",
        name: "How do I plan my surround and mantel design so it stays compliant and looks proportional?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Start with the insert’s published clearance requirements, then design the mantel height, depth, and side legs around those constraints. If you are changing facing materials like tile or stone, confirm final dimensions with your installer so finish thickness does not create clearance or fit issues.",
        },
      },
      {
        "@type": "Question",
        name: "What determines the total installed cost of a gas fireplace insert?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Turnkey cost depends on five factors: the insert model and size tier, chimney height and direct-vent liner length, whether gas and electrical lines already reach the firebox, any surround or mantel finish upgrades, and local permit/inspection requirements.",
        },
      },
      {
        "@type": "Question",
        name: "What five measurements do I need before shopping for a gas insert?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Measure your front opening width, front opening height, firebox depth, rear wall width, and rear height. Because masonry fireboxes taper toward the back, rear width and depth often determine which insert size will fit.",
        },
      },
    ],
  },
];

// AEO/SEO structured data for "precast-mantel-manufacturing-california" — approved
// by Natalie Casey. See the module comment above gasFireplaceInsertJsonLd for why
// this is kept as an opt-in, per-slug addition rather than a default for every post.
const precastMantelArticleJsonLd: object[] = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": "https://www.calmantel.com/insights/precast-mantel-manufacturing-california#article",
    headline: "Precast Mantel Manufacturing in California: What to Know",
    description:
      "Learn how California-manufactured precast concrete mantels are molded, cured, and hand-finished — plus how to compare precast vs. solid wood, check clearances, and plan installation.",
    image: "https://www.calmantel.com/projects/audited-new-construction/05-29124-pitcairn-old-world-kingsbury.webp",
    datePublished: "2026-12-28",
    author: { "@type": "Person", name: "Natalie Casey" },
    publisher: { "@id": "https://www.calmantel.com#organization" },
    mainEntityOfPage: "https://www.calmantel.com/insights/precast-mantel-manufacturing-california",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.calmantel.com/insights/precast-mantel-manufacturing-california#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a precast concrete mantel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A precast concrete mantel (cast stone) is a fireplace surround, shelf, or beam cast in a workshop mold, reinforced, cured under controlled conditions, and hand-finished before delivery.",
        },
      },
      {
        "@type": "Question",
        name: "Is precast concrete better than solid wood for a fireplace mantel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on heat clearances and style. Precast concrete is non-combustible and excels with high-heat gas appliances, outdoor fireplaces, and stone-inspired interiors. Solid wood (Oak, Pecan, Maple, or Beech) excels when you want natural grain or custom stain/paint and your appliance clearances allow combustible materials.",
        },
      },
      {
        "@type": "Question",
        name: "What colors and textures are available for California Mantel precast surrounds?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "California Mantel & Fireplace offers 10 precast base colors in up to four hand-applied finishes: Smooth, Old World, Stone World, and Travertine.",
        },
      },
      {
        "@type": "Question",
        name: "Do precast mantels still have clearance rules?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Even though precast concrete is non-combustible, every gas, electric, or wood fireplace has manufacturer-specified framing and facing clearances that must be followed alongside local California or Nevada building codes.",
        },
      },
      {
        "@type": "Question",
        name: "How are heavy precast mantels anchored in California homes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Heavy precast surrounds require solid framing blocking and structural fasteners anchored into studs or framing members — not drywall anchors — to meet California seismic and safety standards.",
        },
      },
      {
        "@type": "Question",
        name: "Can I customize a precast mantel to fit a non-standard fireplace opening?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because California Mantel & Fireplace manufactures in-house in California, surrounds can be sized to non-standard firebox openings and coordinated with tile or stone veneer build-ups using CAD drawings before casting.",
        },
      },
      {
        "@type": "Question",
        name: "Are fireplace mantels still in style?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, mantels remain a popular way to visually anchor a fireplace wall and add architectural detail. Current preference often leans toward cleaner profiles and lighter stone tones, especially in newer California homes.",
        },
      },
      {
        "@type": "Question",
        name: "How should I plan for delivery and access when ordering a heavy precast mantel in California or Nevada?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Confirm the full weight, crate dimensions, and whether a liftgate is needed, then map the path from curb to final placement. For tight access, stairs, or finished flooring, ask about onsite handling and staging before mounting day.",
        },
      },
      {
        "@type": "Question",
        name: "What should I ask a precast mantel manufacturer to verify quality before I place an order?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask how they reinforce the piece, how long they cure it, how they apply the finish, and what tolerances they hold for critical dimensions like opening width and shelf projection. Also ask how they match color across multi-piece surrounds, what their QC checklist includes, and what happens if a piece arrives out of spec or damaged.",
        },
      },
      {
        "@type": "Question",
        name: "How do I coordinate a precast mantel with tile, stone veneer, or drywall so the final reveal lines look intentional?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Get finish samples early and confirm build-ups for tile thickness, mortar, backer board, and any veneer returns before you approve final dimensions. A quick elevation drawing with exact reference points for grout lines, outlets, and trim edges helps you avoid awkward gaps, uneven reveals, or last-minute field cuts.",
        },
      },
    ],
  },
];

// AEO/SEO structured data for "fireplace-mantel-buyers-guide" — approved by Natalie
// Casey. See the module comment above gasFireplaceInsertJsonLd for context.
const mantelBuyersGuideJsonLd: object[] = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": "https://www.calmantel.com/insights/fireplace-mantel-buyers-guide#article",
    headline: "Fireplace Mantel Buyer's Guide: Precast Concrete vs. Solid Wood, Sizing & Clearances",
    description:
      "How to choose the right fireplace mantel for a California home — comparing precast concrete surrounds, solid wood mantels, and beams, plus sizing rules, clearances, and finish selection.",
    image:
      "https://www.calmantel.com/projects/audited-new-construction/13-25396-heat-and-glo-true-42-tranquil-greige-with-padthaway-stone-worl.webp",
    datePublished: "2026-12-28",
    author: { "@type": "Person", name: "Natalie Casey" },
    publisher: { "@id": "https://www.calmantel.com#organization" },
    mainEntityOfPage: "https://www.calmantel.com/insights/fireplace-mantel-buyers-guide",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.calmantel.com/insights/fireplace-mantel-buyers-guide#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are the main types of fireplace mantels?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The four main formats are full mantel surrounds (legs, header, and shelf), floating fireplace beams, full-height overmantels for tall walls, and coordinating hearth slabs.",
        },
      },
      {
        "@type": "Question",
        name: "Should I choose a precast concrete mantel or a solid wood mantel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Choose precast concrete for a stone or clean architectural finish, tighter non-combustible clearances around a gas fireplace, or outdoor durability. Choose solid wood (Oak, Pecan, Maple, or Beech) for natural grain or custom stain/paint when appliance clearances allow combustible materials.",
        },
      },
      {
        "@type": "Question",
        name: "How wide should a fireplace mantel be compared to the firebox?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Size the mantel to the firebox opening first so the legs or beam extend cleanly beyond both sides of the opening while respecting the fireplace manufacturer's facing and clearance specifications.",
        },
      },
      {
        "@type": "Question",
        name: "How high does a mantel need to be above a fireplace?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Required mantel height depends on the specific fireplace model, whether the mantel is combustible (wood) or non-combustible (precast concrete), and how far the shelf projects from the wall. Always verify against the appliance installation manual.",
        },
      },
      {
        "@type": "Question",
        name: "Can I mount a TV above a fireplace mantel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often yes, depending on the fireplace's heat-management options, the mantel material and depth, and the TV manufacturer's temperature limits. Pairing a non-combustible precast surround or beam with a properly specified gas or electric fireplace makes TV placement easier to plan.",
        },
      },
      {
        "@type": "Question",
        name: "Does California Mantel & Fireplace manufacture custom mantel sizes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. California Mantel & Fireplace manufactures precast concrete and solid wood mantels in-house in California and can size surrounds and beams to fit standard or custom fireplace openings, backed by CAD drawings and licensed installation.",
        },
      },
    ],
  },
];

// Opt-in per-slug lookup — only slugs listed here get extra JSON-LD rendered on
// their post page. Add a new slug/array pair above and reference it here to give
// another post its own approved schema; don't apply one post's schema to others.
const postSchemaBySlug: Record<string, object[]> = {
  "how-to-choose-a-gas-fireplace-insert": gasFireplaceInsertJsonLd,
  "precast-mantel-manufacturing-california": precastMantelArticleJsonLd,
  "fireplace-mantel-buyers-guide": mantelBuyersGuideJsonLd,
};

export function getInsightPostJsonLd(slug: string): object[] | undefined {
  return postSchemaBySlug[slug];
}

export function getInsightPost(slug: string) {
  return insightPosts.find((p) => p.slug === slug);
}
