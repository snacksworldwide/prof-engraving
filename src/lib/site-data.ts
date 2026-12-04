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
    line1: "12300 NW 7th Avenue",
    line2: "North Miami, FL 33168",
    full: "12300 NW 7th Avenue, North Miami, FL 33168",
  },
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  highlights: string[];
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
  },
];

export const navCategories = categories.filter((c) =>
  [
    "trophies",
    "plaques",
    "medals",
    "clocks",
    "tiaras",
    "ribbons",
    "pens",
    "gifts",
    "desk-sets",
  ].includes(c.slug),
);
