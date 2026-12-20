import { EditorialContent } from "@/types/content";

export type TimelineEvent = {
  year: number;
  title: string;
  description: string;
};

export const founderTimeline: TimelineEvent[] = [
  { year: 1887, title: "Birth in the Humbert Orchard", description: "M. Rind Humbert is born above a packing shed during a thunderstorm later described as 'botanically significant.'" },
  { year: 1898, title: "The First Tap", description: "At eleven, he taps a watermelon and becomes convinced that the sound contains grammatical structure." },
  { year: 1906, title: "The Acoustic Expulsion", description: "After a disagreement concerning acoustic experimentation, he leaves boarding school and begins independent research." },
  { year: 1912, title: "Travels in the Cantaloupe Belt", description: "He conducts a decade-defining tour through agricultural regions, collecting folklore, correspondence and increasingly detailed notebooks." },
  { year: 1921, title: "The Hydration Notebooks", description: "Humbert records his theory that neglected purposes wither in direct proportion to unobserved thirst." },
  { year: 1937, title: "The Hollow Affirmative", description: "During a storm, he hears a cantaloupe emit what he calls a hollow affirmative and declares the beginning of a complete science of ripening." },
  { year: 1948, title: "The Book of Ripening", description: "The foundational text appears, complete with diagrams, appendices and a comprehensive system of instruction." },
  { year: 1954, title: "First House of Cultivation", description: "A modest leased hall becomes the first formal center for Guided Thumping and communal slicing." },
  { year: 1958, title: "The Grand Conservatory Opens", description: "The movement's headquarters opens, establishing marble, brass and symmetry as the enduring visual language of the Church." },
  { year: 1963, title: "The Rind Resonance Meter", description: "Humbert unveils the walnut-and-brass instrument that establishes the enduring standard of cultivation technology." },
  { year: 1974, title: "Returning of the Seed", description: "Humbert dies after instructing followers that the work must remain larger than any single personality." },
  { year: 2026, title: "The Digital Vine", description: "The Church expands online, preserving the founder’s writings and archival legacy for a new generation." },
];

export const founderPages: EditorialContent[] = [
  {
    slug: "founder",
    kicker: "The First Cultivator",
    title: "M. Rind Humbert",
    subtitle: "Orchard heir, acoustic researcher, hydration theorist, cartographer of interior life and founder of the Church of the Sacred Melon.",
    image: "founder-portrait",
    sections: [
      {
        heading: "A life measured in melons",
        body: [
          "M. Rind Humbert was born in 1887 in the Humbert Orchard Territories, where he distinguished himself as a child of unusual seriousness and an exceptional ability to hold the attention of adults when discussing fruit.",
          "By middle age he had been an orchard surveyor, traveling lecturer, acoustic researcher, botanical cartographer, publisher, retreat director, architectural patron and the author of 47 monographs, establishing a comprehensive literature of cultivation.",
        ],
        quote: "I did not choose the melon. I developed the capacity to answer when it thumped.",
      },
      {
        heading: "Discovery and systematization",
        body: [
          "His central revelation occurred during the storm of 1937, when a cantaloupe produced the Hollow Affirmative. Humbert interpreted this sound as evidence that every human being contained an eternal seed temporarily obscured by the rind of social habit.",
          "He spent the remainder of his life transforming this single poetic insight into a system of stages, ceremonies, technologies, archival procedures and committees. The transformation of revelation into durable institution remains central to his legacy.",
        ],
      },
      {
        heading: "The official legacy",
        body: [
          "The Church remembers Humbert as a compassionate founder whose greatest teaching was that sweetness must be shared. It also preserves his conviction that simplicity and monumental beauty must both serve the distribution of sweetness.",
        ],
      },
    ],
  },
  {
    slug: "early-life",
    kicker: "Founder Biography",
    title: "Early Life in the Orchard Territories",
    subtitle: "The formative years of a boy who heard structure in fruit long before formal methods existed to interpret it.",
    image: "watermelon-field",
    sections: [
      {
        heading: "A childhood among crates",
        body: [
          "The young Humbert grew up surrounded by harvest ledgers, crate labels, seasonal workers and the severe geometry of irrigation ditches. He later claimed the orchard taught him that everything valuable requires patience, water and documentation.",
          "Teachers described him as curious but acoustically preoccupied. At age eleven he conducted his first systematic melon tapping experiment, using a numbering system so elaborate that the results have never been successfully reconstructed.",
        ],
      },
    ],
  },
  {
    slug: "discovery",
    kicker: "Founder Biography",
    title: "The Discovery of the Eternal Seed",
    subtitle: "How one storm, one cantaloupe and one attentive listener altered the course of spiritual history.",
    image: "sacred-cross-section",
    sections: [
      {
        heading: "The storm of 1937",
        body: [
          "According to official accounts, Humbert took shelter in the family packing shed as lightning crossed the valley. He tapped a cantaloupe to test its ripeness and heard a resonance he later transcribed as 'yes, but inwardly.'",
          "Institutional historians regard the precise acoustics of the evening as inseparable from the meaning Humbert discerned within them.",
        ],
      },
      {
        heading: "From insight to system",
        body: [
          "Humbert spent the following decade developing seed anthropology, rind mechanics, hydration ethics and the earliest forms of Guided Thumping. His notebooks reveal a movement from lyrical speculation toward comprehensive tabulation.",
        ],
      },
    ],
  },
  {
    slug: "works",
    kicker: "Founder Biography",
    title: "The Published Works",
    subtitle: "Forty-seven monographs, twelve reference volumes, six ceremonial manuals and a substantial body of unpublished correspondence.",
    image: "scholars-library",
    sections: [
      {
        heading: "A monumental bibliography",
        body: [
          "The official bibliography includes foundational scripture, practical manuals, cosmological essays, orchard correspondence and a twelve-volume encyclopaedia organized by rind thickness.",
          "Institutional editors describe the works as the largest cohesive statement on human ripeness produced by a single orchard heir.",
        ],
      },
    ],
  },
  {
    slug: "archive",
    kicker: "Founder Archives",
    title: "Archival Recordings and Historical Photographs",
    subtitle: "Restored lectures, portraits and documentary fragments from the formative decades of the movement.",
    image: "archive-interview",
    sections: [
      {
        heading: "The preserved voice",
        body: [
          "The Humbert Archive contains reel-to-reel lectures, dictated memoranda, ceremonial music and several recordings in which the founder pauses for water with ceremonial gravity.",
          "Digital restoration has clarified his distinctive vocal cadence, often described as combining the patience of a lecturer with the precision of an archivist.",
        ],
      },
    ],
  },
  {
    slug: "legacy",
    kicker: "Founder Biography",
    title: "Legacy and Continuing Influence",
    subtitle: "The global institutional afterlife of a man who insisted that the fruit must always point beyond itself.",
    image: "hero-conservatory",
    sections: [
      {
        heading: "Reverence and responsibility",
        body: [
          "Humbert's legacy joins practical humility to institutional grandeur. His teachings encourage patience, generosity and the disciplined distribution of insight.",
          "The Church preserves his writings, methods and admonitions so that revelation may remain active rather than merely monumental.",
        ],
      },
    ],
  },
];
