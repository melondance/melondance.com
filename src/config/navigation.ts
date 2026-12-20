export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "M. Rind Humbert",
    href: "/founder",
    children: [
      { label: "Biography", href: "/founder" },
      { label: "Early Life", href: "/founder/early-life" },
      { label: "Discovery of the Seed", href: "/founder/discovery" },
      { label: "Published Works", href: "/founder/works" },
      { label: "Interactive Timeline", href: "/founder/timeline" },
      { label: "Archival Recordings", href: "/founder/archive" },
      { label: "Legacy", href: "/founder/legacy" },
    ],
  },
  {
    label: "What Is the Sacred Melon?",
    href: "/about",
    children: [
      { label: "Origins of Melon Worship", href: "/about/origins" },
      { label: "Foundational Truths", href: "/about/foundational-truths" },
      { label: "The Eternal Seed", href: "/about/eternal-seed" },
      { label: "The Nature of the Rind", href: "/about/nature-of-rind" },
      { label: "Sacred Varieties", href: "/about/sacred-varieties" },
      { label: "Humanity and the Vine", href: "/about/humanity-and-vine" },
      { label: "Beliefs & Practices", href: "/beliefs" },
    ],
  },
  {
    label: "Houses of Cultivation",
    href: "/locations",
    children: [
      { label: "Locate a Conservatory", href: "/locations/map" },
      { label: "The Grand Conservatory", href: "/locations/grand-conservatory" },
      { label: "Regional Centers", href: "/locations" },
      { label: "Community Melon Gardens", href: "/initiatives/community-melon-gardens" },
    ],
  },
  {
    label: "Sacred Melon Today",
    href: "/news",
    children: [
      { label: "Newsroom", href: "/news" },
      { label: "Grand Openings", href: "/news" },
      { label: "International Events", href: "/news" },
      { label: "Melon Broadcasting Network", href: "/media" },
      { label: "Featured Films", href: "/media" },
    ],
  },
  {
    label: "How We Help",
    href: "/initiatives",
    children: [
      { label: "Melons Without Borders", href: "/initiatives/melons-without-borders" },
      { label: "International Hydration Initiative", href: "/initiatives/international-hydration-initiative" },
      { label: "Seeds for Peace", href: "/initiatives/seeds-for-peace" },
      { label: "World Rind Foundation", href: "/initiatives/world-rind-foundation" },
      { label: "International Vine Corps", href: "/initiatives/international-vine-corps" },
    ],
  },
  { label: "FAQ", href: "/faq" },
  {
    label: "Library & Services",
    href: "/library",
    children: [
      { label: "Complete Cultivation Library", href: "/library" },
      { label: "The Book of Ripening", href: "/library/the-book-of-ripening" },
      { label: "Guided Thumping", href: "/beliefs/guided-thumping" },
      { label: "Ceremonies", href: "/beliefs/ceremonies" },
    ],
  },
  {
    label: "Online Courses",
    href: "/membership/courses",
    children: [
      { label: "Cultivation Courses", href: "/membership/courses" },
      { label: "Personal Ripeness Evaluation", href: "/membership/evaluation" },
      { label: "The Path to Total Ripeness", href: "/path" },
      { label: "Membership", href: "/membership" },
    ],
  },
  { label: "Newsroom", href: "/news" },
];
