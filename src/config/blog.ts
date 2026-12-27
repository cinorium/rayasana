export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** ISO dates. Change `updated` only when the content really changes. */
  published: string;
  updated: string;
  intro: string;
  sections: BlogSection[];
  tool: { slug: string; label: string };
  sources: { label: string; url: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "hvac-replacement-cost",
    title: "How Much Does HVAC Replacement Cost in 2026?",
    description:
      "Typical 2026 installed price ranges for HVAC replacement by system size and type, what moves the price, and how to compare quotes.",
    published: "2026-12-27",
    updated: "2026-12-27",
    intro:
      "There is no single price for a new HVAC system. Size, equipment, efficiency, ductwork and local labor all change the total. These ranges help you judge whether a quote is in a reasonable zone before you sign.",
    sections: [
      {
        heading: "Typical AC-only replacement cost by size",
        paragraphs: [
          "The ranges below are for replacing central AC with an existing furnace, using mid-tier equipment, as published by IsMyQuoteFair in April 2026. They are industry typicals, not guarantees.",
        ],
        table: {
          head: ["System size", "Installed price (USD)"],
          rows: [
            ["1.5 to 2 tons", "$5,500 – $8,500"],
            ["2 to 2.5 tons", "$6,500 – $9,800"],
            ["3 tons", "$7,800 – $11,500"],
            ["3.5 to 4 tons", "$9,200 – $13,500"],
            ["4 to 5 tons", "$10,800 – $15,500"],
          ],
        },
      },
      {
        heading: "Cost by system type (3 ton)",
        table: {
          head: ["System", "Installed price (USD)"],
          rows: [
            ["AC and 80% gas furnace", "$8,500 – $13,500"],
            ["Heat pump, before rebates", "$11,000 – $17,500"],
            ["Dual fuel (heat pump and gas furnace)", "$13,500 – $19,500"],
          ],
        },
      },
      {
        heading: "What moves the price",
        bullets: [
          "Efficiency rating: higher SEER2 equipment costs more up front.",
          "Ductwork, electrical work, drainage or line set changes found on site.",
          "Brand tier and warranty coverage.",
          "Region: labor rates differ a lot between markets.",
          "Permits, removal of the old system and startup checks.",
        ],
      },
      {
        heading: "How to compare quotes",
        paragraphs: [
          "Ask each contractor for the equipment model numbers, the capacity, the efficiency rating, what installation includes and what the warranty covers. Ask how the size was chosen. A proper load calculation is more reliable than matching the old unit or using floor area alone.",
        ],
      },
    ],
    tool: { slug: "hvac-estimator", label: "Try the HVAC replacement estimator" },
    sources: [
      {
        label: "IsMyQuoteFair: HVAC replacement cost in 2026",
        url: "https://ismyquotefair.ai/guides/how-much-does-hvac-replacement-cost-2026",
      },
    ],
  },
  {
    slug: "roof-replacement-cost",
    title: "Roof Replacement Cost in 2026: Price per Square by Material",
    description:
      "Installed roofing prices per square for asphalt, metal, tile and slate, how to work out your roof size, and what raises the total.",
    published: "2026-12-27",
    updated: "2026-12-27",
    intro:
      "Roofers price by the square, which means 100 square feet of roof surface. Once you know roughly how many squares you have and which material you want, you can sanity check a quote.",
    sections: [
      {
        heading: "Installed price per square",
        paragraphs: [
          "Approximate 2026 ranges for a standard walkable roof, converted from the per square foot figures published by The Roofing Brief.",
        ],
        table: {
          head: ["Material", "Per square (USD)"],
          rows: [
            ["3-tab asphalt", "$400 – $600"],
            ["Architectural asphalt", "$500 – $800"],
            ["Wood shake", "$600 – $1,300"],
            ["Metal panels or shingles", "$800 – $1,400"],
            ["Standing seam metal", "$1,800 – $2,450"],
            ["Concrete or clay tile", "$1,000 – $1,800"],
            ["Slate", "$1,500 – $3,000 or more"],
          ],
        },
      },
      {
        heading: "What a typical homeowner pays",
        paragraphs: [
          "The same source puts most replacements between $7,500 and $14,000, with a national average near $10,000. Large, steep or complex roofs and premium materials can cost far more.",
        ],
      },
      {
        heading: "Estimating your roof size",
        paragraphs: [
          "Take the home's footprint, multiply by a pitch factor (a little over 1 for a low roof, around 1.3 for a steep one), add about 10% for waste and divide by 100. A 1,600 sq ft footprint with a medium pitch is roughly 20 squares.",
        ],
      },
      {
        heading: "What raises the total",
        bullets: [
          "Old roofing layers that must be removed.",
          "Valleys, dormers, skylights and chimneys.",
          "Damaged decking discovered after tear-off.",
          "Height, steepness and difficult access.",
          "Local labor rates and seasonal demand.",
        ],
      },
    ],
    tool: { slug: "roofing-estimator", label: "Try the roof replacement estimator" },
    sources: [{ label: "The Roofing Brief: Roof replacement cost", url: "https://theroofingbrief.com/roof-replacement-cost/" }],
  },
  {
    slug: "contractor-website-leads",
    title: "How Contractors Can Get More Leads From Their Website",
    description:
      "Practical changes that help HVAC, roofing, electrical and plumbing websites turn visitors into enquiries, including instant estimates and fast follow-up.",
    published: "2026-12-27",
    updated: "2026-12-27",
    intro:
      "Many contractor websites ask visitors to call or fill in a blank form. People who are still comparing prices often do neither. These changes give them a reason to get in touch.",
    sections: [
      {
        heading: "Answer the price question",
        paragraphs: [
          "Visitors want to know roughly what a job costs. An instant estimate shows a range from your own rates, sets expectations before the first call and invites the visitor to leave their details. Always label it as an estimate that needs a site visit.",
        ],
      },
      {
        heading: "Ask for less",
        bullets: [
          "Request only what you need to reply: a name and an email or phone number.",
          "Keep forms easy to use on a phone.",
          "Put the next step close to the answer, not on a separate page.",
        ],
      },
      {
        heading: "Reply quickly",
        paragraphs: [
          "Research published in Harvard Business Review in 2011 found that companies that tried to contact online leads within an hour were about seven times more likely to qualify them than those that waited longer, and more than 60 times more likely than those that waited a day or more. The study is old and covered many industries, but the lesson holds: send new enquiries straight to someone who can answer them.",
        ],
      },
      {
        heading: "Show why you can be trusted",
        bullets: [
          "State your license and insurance details where they apply.",
          "Show photos of your own jobs.",
          "Use only real customer reviews.",
          "List the areas you serve and how to reach you.",
        ],
      },
      {
        heading: "Measure it",
        paragraphs: [
          "Count how many visitors use the estimate, how many send their details and how many become booked jobs. Change one thing at a time and compare.",
        ],
      },
    ],
    tool: { slug: "hvac-estimator", label: "See an instant estimate tool in action" },
    sources: [
      { label: "The Short Life of Online Sales Leads (Harvard Business Review, 2011)", url: "https://scholarsarchive.byu.edu/facpub/9711" },
      { label: "JLC: summary of the study's figures", url: "https://www.jlconline.com/business/sales-marketing/the-key-to-converting-web-leads-rapid-response" },
    ],
  },
];

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
