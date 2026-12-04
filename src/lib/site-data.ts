const referenceYear = 2026;

export const business = {
  name: "Professional Engraving & Trophy",
  shortName: "Professional Engraving",
  since: 1964,
  yearsInBusiness: referenceYear - 1964,
  copyrightYear: referenceYear,
  tagline: "Excellence in Service Since 1964",
  phone: "(305) 681-0872",
  phoneHref: "tel:+13056810872",
  fax: "(305) 953-4196",
  email: "admin@professionalengraving.com",
  address: {
    line1: "14124 NW 27th Ave",
    line2: "Opa-locka, FL 33054",
    full: "14124 NW 27th Ave, Opa-locka, FL 33054",
  },
  googleRating: 4.8,
  googleReviewCount: 21,
  googleReviewsUrl:
    "https://www.google.com/maps/place/Professional+Engraving+%26+Trophy/@25.9030921,-80.2466971,965m/data=!3m2!1e3!4b1!4m6!3m5!1s0x88d9b1dd4bd60e93:0x950302a60c276310!8m2!3d25.9030873!4d-80.2441222!16s%2Fg%2F1v2gfkjc?entry=ttu",
};

export const categoryTags = [
  { slug: "sports", label: "Sports & Leagues" },
  { slug: "school-youth", label: "School & Youth" },
  { slug: "corporate", label: "Corporate & Office" },
  { slug: "pageant-celebration", label: "Pageant & Celebration" },
  { slug: "weddings-milestones", label: "Weddings & Milestones" },
  { slug: "everyday-gifts", label: "Office & Everyday Gifts" },
  { slug: "prestige", label: "Prestige & Fine Awards" },
] as const;

export type CategoryTagSlug = (typeof categoryTags)[number]["slug"];

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  highlights: string[];
  tags: CategoryTagSlug[];
};

export const categories: Category[] = [
  {
    slug: "trophies",
    name: "Trophies",
    short: "Championship-ready trophies for every sport and event.",
    description:
      "From little-league championships to corporate sales contests, we build trophies that feel as good as the win. Choose a classic column trophy, a modern resin figure, or a custom build designed around your event.",
    highlights: [
      "Sports trophies for soccer, baseball, basketball, and more",
      "Corporate and sales achievement trophies",
      "Custom column heights and figure toppers",
      "Fast turnaround for league and tournament deadlines",
    ],
    tags: ["sports", "school-youth", "corporate"],
  },
  {
    slug: "plaques",
    name: "Plaques",
    short: "Wood, acrylic, and metal plaques engraved to last.",
    description:
      "A plaque is the award people keep on their wall for decades. We engrave wood-finish, acrylic, and metal plaques with crisp, permanent lettering and your choice of plate style.",
    highlights: [
      "Walnut and cherry finish wood plaques",
      "Clear and colored acrylic plaques",
      "Brass, silver, and gold-tone plates",
      "Employee recognition and retirement plaques",
    ],
    tags: ["corporate", "weddings-milestones"],
  },
  {
    slug: "medals",
    name: "Medals",
    short: "Durable medals with custom ribbons for every age group.",
    description:
      "Medals for soccer leagues, 5Ks, school events, and team sports — in bulk or in small batches, with ribbon colors matched to your event.",
    highlights: [
      "Stock and custom medallion designs",
      "Bulk pricing for leagues and schools",
      "Matching neck ribbons in any color",
      "Participation and placement sets",
    ],
    tags: ["sports", "school-youth"],
  },
  {
    slug: "clocks",
    name: "Clocks",
    short: "Engraved desk and wall clocks for lasting recognition.",
    description:
      "A clock makes a milestone award feel permanent. We engrave desk and wall clocks for retirements, anniversaries, and executive gifts.",
    highlights: [
      "Desk and mantel clock styles",
      "Wall clocks for office and conference rooms",
      "Engraved brass plates with name and date",
      "Popular for retirement and anniversary gifts",
    ],
    tags: ["corporate", "weddings-milestones", "everyday-gifts"],
  },
  {
    slug: "tiaras",
    name: "Tiaras",
    short: "Pageant and celebration tiaras, ready for the crown moment.",
    description:
      "Pageant season staples — tiaras and crowns for queens, quinceañeras, and celebrations, with sashes and accessories available to match.",
    highlights: [
      "Pageant and quinceañera tiaras",
      "Rhinestone and crystal styles",
      "Matching sashes available",
      "Special orders welcome",
    ],
    tags: ["pageant-celebration"],
  },
  {
    slug: "ribbons",
    name: "Ribbons",
    short: "Award ribbons in every placement color, custom printed.",
    description:
      "From 1st place to 10th, rosette to streamer style — ribbons printed with your event name, date, and placement for fairs, shows, and school events.",
    highlights: [
      "Standard 1st–10th place color sets",
      "Rosette and streamer styles",
      "Custom event and sponsor text",
      "Bulk pricing for schools and fairs",
    ],
    tags: ["sports", "school-youth"],
  },
  {
    slug: "pens",
    name: "Pens",
    short: "Engraved pens for executive gifts and corporate branding.",
    description:
      "A personalized pen is a small gift that gets noticed every day. We engrave metal pens for executive gifts, closings, and corporate giveaways.",
    highlights: [
      "Metal and executive pen styles",
      "Name, title, and date engraving",
      "Gift box options available",
      "Great for closings, graduations, and promotions",
    ],
    tags: ["corporate", "everyday-gifts"],
  },
  {
    slug: "gifts",
    name: "Gifts",
    short: "Personalized gifts for every milestone and occasion.",
    description:
      "Not every award fits a category. We engrave a wide range of gift items for weddings, graduations, retirements, and corporate milestones.",
    highlights: [
      "Wedding and anniversary keepsakes",
      "Graduation and retirement gifts",
      "Corporate gift programs",
      "Ask us about custom requests",
    ],
    tags: ["everyday-gifts", "weddings-milestones", "corporate"],
  },
  {
    slug: "desk-sets",
    name: "Desk Sets",
    short: "Executive desk sets engraved for offices and milestones.",
    description:
      "Classic executive desk sets — pen holders, nameplates, and accessories — engraved for new offices, promotions, and retirements.",
    highlights: [
      "Pen and pencil desk sets",
      "Engraved nameplates",
      "Marble and wood-base styles",
      "Popular for new-office and promotion gifts",
    ],
    tags: ["corporate", "everyday-gifts"],
  },
  {
    slug: "crystal-and-fine-awards",
    name: "Crystal & Fine Awards",
    short: "Crystal and glass awards for your most prestigious honors.",
    description:
      "For the awards that need to make an impression, our crystal and fine glass pieces are cut and etched for boardrooms, galas, and lifetime-achievement honors.",
    highlights: [
      "Optical crystal blocks and towers",
      "Etched glass awards",
      "Gala and lifetime-achievement pieces",
      "Gift boxes included",
    ],
    tags: ["prestige", "corporate", "weddings-milestones"],
  },
];

export const navCategories = categories;

export type Testimonial = {
  id: string;
  name: string;
  context?: string;
  relativeTime: string;
  rating: number;
  quote: string;
  truncated?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "avp",
    name: "AVP",
    context: "Local Guide · 472 reviews · 49 photos",
    relativeTime: "6 years ago",
    rating: 5,
    quote:
      "Great Job and Quick! Called in on Monday Morning, he right away picked up, showed him over email what I needed and in 48 hours I had my 12 Cheese Slates Engraved. Very nice guy, Good Pricing and fast!",
  },
  {
    id: "tamikia-jones",
    name: "Tamikia Jones",
    context: "Local Guide · 69 reviews · 58 photos",
    relativeTime: "7 years ago",
    rating: 5,
    quote:
      "OMG very fast and did the job in 1 day. I was impressed with Claudio professional and friendly hospitality.",
  },
  {
    id: "paulette-philippe",
    name: "Paulette Philippe",
    context: "Local Guide · 97 reviews · 142 photos",
    relativeTime: "7 years ago",
    rating: 5,
    quote:
      "I placed an online order on Thurs and it was ready the same day! Claudio is excellent, proficient, and wonderful to work with.",
  },
  {
    id: "kimberly-holmes",
    name: "Kimberly Holmes",
    context: "5 reviews",
    relativeTime: "a year ago",
    rating: 5,
    quote:
      "I didn't get any work done today but customer service was excellent. Honest, respectful and fair.",
  },
  {
    id: "michelle-zuvic",
    name: "Michelle Zuvic",
    context: "Local Guide · 16 reviews · 5 photos",
    relativeTime: "4 years ago",
    rating: 5,
    quote:
      "Great job, quality and costumer service. I called in a hurry and Mr. Claudio attended me very well, he immediately understood what I was needing and was ready in a couple of hours.",
  },
  {
    id: "margareth-reed",
    name: "Dr. Margareth Reed",
    context: "Local Guide · 8 reviews · 30 photos",
    relativeTime: "2 years ago",
    rating: 5,
    quote:
      "This place has been my go to for all my Awards and Plaques for my events since 2015. This year for our 8th Annual Vision Board Brunch Party with The Women Breathe Again Holistic Center, I had four Awards made. The Resilient Women Award…",
    truncated: true,
  },
  {
    id: "kareem-scott",
    name: "Kareem Scott",
    context: "Local Guide · 37 reviews · 4 photos",
    relativeTime: "8 years ago",
    rating: 5,
    quote:
      "I was in town and needed a plaque for a family reunion that was 2 weeks away. The difficult thing for me was I was in town for one day and didn't have the wording together. A few days later I called from my home state and we communicated…",
    truncated: true,
  },
  {
    id: "jose-eduardo-triana",
    name: "Jose Eduardo Triana",
    context: "11 reviews",
    relativeTime: "8 months ago",
    rating: 5,
    quote: "Extremely professional. 100% recommended.",
  },
  {
    id: "gas-nmyveins",
    name: "Gas Nmyveins",
    context: "Local Guide · 20 reviews",
    relativeTime: "9 years ago",
    rating: 5,
    quote:
      "This is a great place to do business! The manager, Claudio, is very friendly and really cares about taking care of his customers.",
  },
  {
    id: "pushkar-singh",
    name: "Pushkar M. Singh, Esq.",
    context: "Local Guide · 262 reviews · 465 photos",
    relativeTime: "8 years ago",
    rating: 5,
    quote: "5 STAR SERVICE and GREAT PRICES",
  },
];
