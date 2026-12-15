// All editable content lives here. Replace remaining [PLACEHOLDER] text before going live.

export interface Service {
  id: string;
  title: string;
  summary: string;
  details: string[];
  message: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

export const site = {
  brandName: "Panda Tarapith",
  tagline: "Generations of Sacred Devotion & Seva",
  heroTitle: ["Panda Tarapith —", "Generations of Sacred Devotion & Seva"],
  heroText:
    "Experience authentic Maa Tara Puja Bidhi, sacred Joggo rituals, and guided spiritual darshan in the holy land of Birbhum Tarapith with traditional sebayet guidance.",
  badge: "Birbhum • Tarapith Seva",

  // Country code + number, digits only. WhatsApp links use this.
  whatsappNumber: "918617444458",
  contact: {
    phoneDisplay: "+91 86174-44458",
    phoneTel: "+918617444458",
  },
  defaultMessage: "Namaskar, I would like to inquire about your services at Tarapith.",

  video: {
    src: "./videos/tarapith-promo.mp4",
    poster: "./images/hero-goddess.png",
  },

  artwork: {
    goddess: "./images/hero-goddess.png",
    sadhu: "./images/sadhu-hibiscus.png",
  },

  panda: {
    fullName: "Aditya Panda",
    badge: "Tarapith Sebayet / Panda",
    lineage: "[Lineage and number of generations served]",
    services: ["Puja Bidhi", "Joggo", "Darshan & Sightseeing guidance"],
    languages: ["Bengali", "Hindi", "English"],
    hours: "[Service hours and availability]",
    location: "[Location / landmark in Tarapith]",
    photo: "./images/sadhu-hibiscus.png",
  },

  ticker: [
    "॥ জয় মা তারা ॥",
    "Sacred Heritage",
    "Authentic Tantric Seva",
    "Traditional Puja Bidhi",
    "Devotional Lineage",
    "Guided Spiritual Darshan",
  ],

  services: [
    {
      id: "history",
      title: "History of Tarapith & Generations We Serve",
      summary: "The heritage of Tarapith, Maa Tara's spiritual legacy, and our family's multi-generational seva.",
      details: [
        "Tarapith is one of the best-known Shakta pilgrimage sites in Birbhum district, West Bengal, on the banks of the Dwarka river.",
        "[Write your family's history here: when your seva began, how it has passed down through generations, and the devotees you have served.]",
      ],
      message: "Namaskar, I would like to know more about the history of Tarapith and your family's generations of seva.",
    },
    {
      id: "puja",
      title: "Puja Bidhi",
      summary: "Traditional Tarapith puja rituals, samagri guidance, sankalpa support, and darshan assistance.",
      details: [
        "Each puja is performed step by step, with the sankalpa explained so you understand what is being offered.",
        "[List your puja packages here, with what is included and the price for each.]",
      ],
      message: "Namaskar, I would like to inquire about Puja Bidhi at Tarapith.",
    },
    {
      id: "joggo",
      title: "Joggo",
      summary: "Sacred Vedic and Tantric fire rituals (Havan / Joggo) performed with proper vidhi, mantras, and offerings.",
      details: [
        "Joggo is performed with the required samagri, mantras, and offerings in the proper order.",
        "[Describe the Joggo rituals you perform, the duration, and what the family should prepare.]",
      ],
      message: "Namaskar, I would like to inquire about Joggo (Havan) rituals.",
    },
    {
      id: "tour",
      title: "Tour & Sightseeing",
      summary: "Guided local and nearby spiritual sightseeing around Tarapith with comfortable travel guidance.",
      details: [
        "A guided visit covers the temple, the surrounding area, and the nearby spiritual sites.",
        "[Add your tour routes, timings, and what is included.]",
      ],
      message: "Namaskar, I would like to inquire about a guided Tour & Sightseeing around Tarapith.",
    },
  ] satisfies Service[],

  blogPosts: [
    {
      id: "welcome",
      title: "Welcome to Tarapith",
      summary: "What to expect when you visit Tarapith for puja and darshan.",
      paragraphs: [
        "[Write your introduction here: arrival, the temple timings, and what devotees should bring.]",
        "[Add tips on dress code, respectful behaviour in the temple, and the best time to visit.]",
      ],
    },
    {
      id: "puja-guide",
      title: "A Simple Guide to Puja Preparation",
      summary: "The samagri and sankalpa details to prepare before your puja.",
      paragraphs: [
        "[Explain the samagri list and how to prepare the offerings.]",
        "[Explain the sankalpa and what the family should be ready for on the day.]",
      ],
    },
  ] satisfies BlogPost[],

  gallery: [
    { caption: "Temple view" },
    { caption: "Puja in progress" },
    { caption: "Joggo ritual" },
    { caption: "Devotees at darshan" },
    { caption: "Surrounding area" },
    { caption: "Family seva" },
  ],

  // Replace with your five devotional lines.
  devotionalLines: [
    "[Devotional line 1]",
    "[Devotional line 2]",
    "[Devotional line 3]",
    "[Devotional line 4]",
    "[Devotional line 5]",
  ],

  socials: [
    { label: "YouTube", url: "https://www.youtube.com/" },
    { label: "Instagram", url: "https://www.instagram.com/" },
    { label: "Facebook", url: "https://www.facebook.com/" },
    { label: "WhatsApp", url: "https://wa.me/918617444458" },
  ],
};
