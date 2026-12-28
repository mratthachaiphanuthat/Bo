export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  nav: string;
  category: string;
  year?: string;
  role: string;
  thumb: string;
  images: ProjectImage[];
  body: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "orangesql",
    title: "OrangeSQL",
    nav: "OrangeSQL",
    category: "Product",
    year: "2026",
    role: "Creator",
    thumb: "/projects/orangesql/index.webp",
    images: [
      { src: "/projects/orangesql/1.webp", alt: "OrangeSQL setup wizard, site and admin account step" },
      { src: "/projects/orangesql/2.webp", alt: "OrangeSQL admin home" },
      { src: "/projects/orangesql/3.webp", alt: "OrangeSQL post editor with image upload" },
      { src: "/projects/orangesql/4.webp", alt: "OrangeSQL form for deploying a site design from GitHub" },
    ],
    body: [
      "OrangeSQL is a content management system built around privacy and security. The concept is a site that is protected from the moment it is installed, on ordinary shared hosting, with no server to manage.",
      "Setup is a two-step wizard in the browser, opened with a one-time token. It tests the database login before saving it, creates the admin account, then switches itself off for good.",
      "The admin holds posts, pages, and an image library. A site design comes from GitHub: paste the link, press Deploy, and the theme, pages, and images go live. Earlier versions are kept, so a site can be rolled back.",
      "LUJO Noir is a complete design for OrangeSQL based on the Lujo Collective site. It comes with its own editor and 268 images.",
      "OrangeSQL is written in Python with Django and is an early test build. Bot checks, request throttling, and an Under Attack page are planned for later releases.",
    ],
    links: [
      { label: "LUJO Noir on GitHub", href: "https://github.com/mratthachaiphanuthat/Webpacks-for-Orangesql" },
    ],
  },
  {
    slug: "lujocollective",
    title: "Lujo Collective",
    nav: "Lujo Collective",
    category: "Web",
    role: "Website",
    thumb: "/projects/lujocollective/index.webp",
    images: [
      { src: "/projects/lujocollective/1.webp", alt: "Lujo Collective homepage" },
      { src: "/projects/lujocollective/2.webp", alt: "Lujo Collective portfolio grid" },
      { src: "/projects/lujocollective/3.webp", alt: "Lujo Collective project page for Fisher Island Market" },
      { src: "/projects/lujocollective/4.webp", alt: "Lujo Collective homepage studio section" },
    ],
    body: [
      "Lujo Collective is an interior and architectural design studio based in Miami. It works across hospitality, high-end residential, conceptual retail, and workplace. The name is Spanish for luxury.",
      "The site is dark and led by photography, with Cormorant Garamond headlines, Manrope for the small text, and a muted gold accent.",
      "It runs on WordPress with a custom theme. The portfolio holds 13 projects across North America, the Caribbean, and Asia, filtered by hospitality, residential, and retail. Each project has its own page with location, sector, and scope.",
    ],
    links: [{ label: "lujocollective.com", href: "https://lujocollective.com/prod/" }],
  },
  {
    slug: "maikao",
    title: "Dokbua / Ajour",
    nav: "Dokbua/Ajour",
    category: "Branding",
    role: "Logo & identity",
    thumb: "/projects/maikao/index.webp",
    images: [
      { src: "/projects/maikao/dokbua_1.webp", alt: "Dokbua lotus mark" },
      { src: "/projects/maikao/dokbua_2.webp", alt: "Dokbua branding applications" },
      { src: "/projects/maikao/ajour_1.webp", alt: "Ajour poolside bar mark" },
      { src: "/projects/maikao/ajour_2.webp", alt: "Ajour identity lockup" },
      { src: "/projects/maikao/ajour_3.webp", alt: "Ajour beach club applications" },
    ],
    body: [
      "This project covers the poolside bar and restaurants at Maikao Dreams Resort and Spa in Phuket, Thailand. I collaborated with the interior design team at Lujo Collective, an interior and architectural studio based in the United States. The brief was a new logo and branding system for DokBua restaurants and Ajour, the poolside beach club.",
      "Dokbua is a Thai cuisine restaurant on the villa property. The name means lotus — a plant with a long history in Asian cultures. The mark uses a realistic lotus illustration with a tinted green as the primary color.",
      "Ajour is a French word with a bright, open meaning. The interior designer was working a French Riviera theme, so the logo follows the language of a luxury French beach club.",
    ],
    links: [
      {
        label: "Figma file",
        href: "https://www.figma.com/design/T0JeNfWsfRUwAi7uzH7HLA/MaiKhao-Ajua-DokBua?node-id=423-2",
      },
    ],
  },
  {
    slug: "clarie",
    title: "Clarie",
    nav: "Clarie",
    category: "Product",
    role: "Design & frontend",
    thumb: "/projects/clarie/index.gif",
    images: [
      { src: "/projects/clarie/clarie-1.jpg", alt: "Clarie new-tab workspace" },
      { src: "/projects/clarie/clarie-2.jpg", alt: "Clarie desktop-like environment" },
    ],
    body: [
      "Clarie is a browser extension that replaces the default new tab with a quiet, desktop-like environment. It is a productivity tool: a short to-do list and a single main priority for the day.",
      "It also serves high-quality desktop backgrounds. Users can download the built-in set or upload a local image of their own.",
    ],
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/clarie/obkoocpicbjnoaljdjbadoadkoemchlp",
      },
    ],
  },
  {
    slug: "splashed",
    title: "Splashed",
    nav: "Splashed",
    category: "Product",
    year: "2020",
    role: "Lead creative",
    thumb: "/projects/splashed/index.png",
    images: [
      { src: "/projects/splashed/logo.png", alt: "Splashed wordmark" },
      { src: "/projects/splashed/splashed-1.png", alt: "Splashed video conference interface" },
      { src: "/projects/splashed/splashed-2.png", alt: "Splashed registration and app screens" },
    ],
    body: [
      "Splashed was built with my team at Tightrope Interactive during the pandemic in 2020. The idea was a free video-conferencing product for customers who needed to meet without friction.",
      "As lead creative I worked directly with the product manager and the marketing team on the brand’s look and feel, and on every asset used in the app and in advertising.",
      "The process was straightforward: product direction, a defined audience, and a survey of the market. I designed a friendly, easy-to-use interface from registration through actual use of the product, including wireframes and user journeys.",
      "On the technical side we chose the open-source Jitsi stack as a base, which shortened both time and cost.",
    ],
  },
  {
    slug: "gikipedia",
    title: "Gikipedia",
    nav: "Gikipedia",
    category: "Experiment",
    role: "UX & frontend",
    thumb: "/projects/gikipedia/index.gif",
    images: [
      { src: "/projects/gikipedia/gikipedia-1.gif", alt: "Gikipedia syllabus navigation" },
      { src: "/projects/gikipedia/gikipedia-2.gif", alt: "Gikipedia article layout" },
    ],
    body: [
      "Gikipedia.org is an experimental project that uses the open-source Wikimedia database and redesigns the page layout. A syllabus sits on the left so a reader can jump between topics without losing the thread.",
    ],
    links: [{ label: "Similarity Design", href: "https://grokipedia.com/" }],
  },
  {
    slug: "eis",
    title: "/eis/",
    nav: "/eis/",
    category: "Commerce",
    role: "Shopify storefront",
    thumb: "/projects/eis/index.webp",
    images: [
      { src: "/projects/eis/eis_1.webp", alt: "/eis/ lookbook" },
      { src: "/projects/eis/eis_2.webp", alt: "/eis/ product presentation" },
    ],
    body: [
      "/eis/ is a Los Angeles luxury specialty brand for the contemporary-bohemian woman, known for modern ethnic and vintage-inspired patterns.",
      "Garments are made with high-quality knits — alpaca, cashmere, merino. The wovens are lightweight and flowy, finished with lace and handmade embroidery.",
      "The storefront was built on Shopify.",
    ],
  },
  {
    slug: "openrice",
    title: "OpenRice",
    nav: "OpenRice",
    category: "Product",
    role: "UX / UI",
    thumb: "/projects/openrice/index.png",
    images: [
      { src: "/projects/openrice/openrice-1.jpg", alt: "OpenRice search interface" },
      { src: "/projects/openrice/openrice-2.jpg", alt: "OpenRice restaurant directory" },
    ],
    body: [
      "I worked at JDB Holdings, a tech startup in Hong Kong that then owned JobsDB, before that business was sold. I reported to the design director and worked under the OpenRice.com domain.",
      "OpenRice is the restaurant directory of record in Southeast Asia — Yelp, essentially, for the region. I designed UX and UI for the web application and its search features.",
    ],
  },
  {
    slug: "kitchentech",
    title: "Kitchen Tech",
    nav: "Kitchen Tech",
    category: "Web",
    role: "CMS & web design",
    thumb: "/projects/kitchentech/index.png",
    images: [{ src: "/projects/kitchentech/kitchentech.jpg", alt: "Kitchen Tech website" }],
    body: [
      "For more than two decades, Connie Charuvastr and her late husband Chanchai Charuvastr built an empire of luxury products in home, furniture, and interiors.",
      "I worked directly with the owner. The site was built on a CMS so the team could template pages and keep content current as new kitchen models landed each year.",
    ],
    links: [{ label: "kitchentech.co.th", href: "https://www.kitchentech.co.th/" }],
  },
  {
    slug: "2monkeysfilms",
    title: "2 Monkeys Films",
    nav: "2MonkeysFilms",
    category: "Web",
    role: "Site design",
    thumb: "/projects/2monkeysfilms/index.webp",
    images: [
      { src: "/projects/2monkeysfilms/1.webp", alt: "2 Monkeys Films homepage" },
      { src: "/projects/2monkeysfilms/2.webp", alt: "2 Monkeys Films work page" },
    ],
    body: [
      "2 Monkeys Films Co. Ltd is based in Bangkok. The company works in film, television, video, and media production. I designed the company site to hold that work.",
    ],
  },
  {
    slug: "leatherocasa",
    title: "LeatherO Casa",
    nav: "LeatherO Casa",
    category: "Web",
    role: "Product catalog",
    thumb: "/projects/leatherocasa/index.webp",
    images: [
      { src: "/projects/leatherocasa/0.webp", alt: "LeatherO Casa catalog cover" },
      { src: "/projects/leatherocasa/1.webp", alt: "LeatherO Casa furniture spread" },
      { src: "/projects/leatherocasa/2.webp", alt: "LeatherO Casa product page" },
      { src: "/projects/leatherocasa/3.webp", alt: "LeatherO Casa interior view" },
    ],
    body: [
      "Leathero is a furniture manufacturing brand. The original site was built in Flash as a product catalog — a timed, cinematic walk through the collection.",
    ],
  },
  {
    slug: "matthewsfamilyfarms",
    title: "Matthews Family Farms",
    nav: "Matthews Family Farms",
    category: "Branding",
    role: "Logo design",
    thumb: "/projects/matthewsfamilyfarms/index.webp",
    images: [
      { src: "/projects/matthewsfamilyfarms/1.webp", alt: "Matthews Family Farms mark" },
      { src: "/projects/matthewsfamilyfarms/2.webp", alt: "Matthews Family Farms lockup" },
    ],
    body: [
      "This was the first logo I was hired to design. Matthews is a U.S. local-produce grower who wanted the mark to read as a farmer.",
      "We arrived at a farm truck seen from the front, paired with his color choices and a simple, easy-to-read wordmark.",
    ],
  },
  {
    slug: "infinitybusinessdev",
    title: "Infinity Business Development",
    nav: "Infinity Business Dev",
    category: "Branding",
    role: "Logo design",
    thumb: "/projects/infinitybusinessdev/index.webp",
    images: [
      { src: "/projects/infinitybusinessdev/1.webp", alt: "Infinity Business Development mark" },
      { src: "/projects/infinitybusinessdev/2.webp", alt: "Infinity lockup applications" },
    ],
    body: [
      "Infinity Business Development Group, Inc. needed a mark for a company that offers end-to-end business services — one consultant, through to the goal.",
      "The visual is two figures joined so they read as people holding hands, forming an infinity symbol.",
    ],
  },
  {
    slug: "babadook",
    title: "Babadook",
    nav: "Babadook",
    category: "Print",
    year: "2014",
    role: "Poster · school project",
    thumb: "/projects/babadook/index.webp",
    images: [{ src: "/projects/babadook/1.webp", alt: "Babadook poster" }],
    body: [
      "A poster-design assignment: pick any film. I picked a horror movie, of course, and had a great time with it.",
      "The film follows a mother and child who invent a monster in their imaginary world — until the monster walks into theirs. Spoiler: they did it to themselves.",
      "I designed a large wooden closet, half open. You cannot see inside, only a red claw mark on the door. Yes, the monster has claws.",
      "Modeled, textured, and rendered in Blender — free, and good — with the internal engine. In 2014 that still felt impressive. The instructor, who had designed for the Saw films, liked it. That feedback still means something.",
    ],
  },
  {
    slug: "movingcard",
    title: "Moving Card",
    nav: "Moving Card",
    category: "Print",
    role: "Invitation · school project",
    thumb: "/projects/movingcard/index.webp",
    images: [
      { src: "/projects/movingcard/0.webp", alt: "Moving card closed" },
      { src: "/projects/movingcard/1.webp", alt: "Moving card pull tab" },
      { src: "/projects/movingcard/2.webp", alt: "Moving card animation layer" },
      { src: "/projects/movingcard/3.webp", alt: "Moving card interior" },
      { src: "/projects/movingcard/4.webp", alt: "Moving card construction" },
      { src: "/projects/movingcard/5.webp", alt: "Moving card reverse" },
    ],
    body: [
      "A school assignment to design an invitation. I chose a moving card — the kind that tells clients a business has a new address — and added a gimmick: an animation layer built into the card itself.",
      "At first glance the recipient sees a cockroach silhouette on the cover. A half-circle cutout on the right, with an arrow, invites them to pull. As a layer of half-transparent stripes slides out, the cockroach appears to run.",
      "The effect is cheap to produce and hard to ignore. Open the card and the new address is waiting. I later rebuilt a sample of the animation on an old WordPress site, where you could drag the layers and watch it run.",
    ],
  },
  {
    slug: "travelposter",
    title: "Travel Poster",
    nav: "Travel Poster",
    category: "Illustration",
    role: "Poster · UCLA Extension",
    thumb: "/projects/travelposter/index.png",
    images: [{ src: "/projects/travelposter/poster.jpg", alt: "Thailand travel poster" }],
    body: [
      "This travel poster was completed in the DCA program at UCLA Extension. It was inspired by a James Bond film shot in the south of Thailand.",
      "The limestone columns are called James Bond Island after the movie. The actual name is Ko Tapu at Khao Phing Kan — Phing Kan meaning “to lean on” in Thai.",
      "Drawn in Photoshop with the pen tool and layered color. A local wooden Thai boat sits on the sand, with a line from an old Tourism Authority of Thailand campaign: Always amazes you.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNeighbors(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return { prev: undefined, next: undefined };
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  };
}
