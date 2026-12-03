export type HubKey = "cambridge" | "nairobi" | "bengaluru";

export const HUB_DATA: Record<
  HubKey,
  { label: string; prefix: string; org: string; status: string; lat: number; lon: number }
> = {
  cambridge: {
    label: "Cambridge, MA",
    prefix: "Current Role:",
    org: "Digital Growth Specialist at SourceTrace",
    status: "Current",
    lat: 42.37,
    lon: -71.11,
  },
  nairobi: {
    label: "Nairobi, KE",
    prefix: "Current Role:",
    org: "Digital Marketing Strategist at Renga Technologies",
    status: "Concurrent",
    lat: -1.29,
    lon: 36.82,
  },
  bengaluru: {
    label: "Bengaluru, IN",
    prefix: "Previous Hub:",
    org: "Channel & ABM at InstaSafe · Aurigastar",
    status: "2024 — 2025",
    lat: 12.97,
    lon: 77.59,
  },
};

export interface ExperienceItem {
  id: string;
  company: string;
  meta: string;
  role: string;
  dates: string;
  current?: boolean;
  badges: { label: string; variant: "live" | "accent" | "neutral" }[];
  brandRgb: string;
  logo: string;
  tags: string[];
  skills: ("search" | "campaigns" | "tools")[];
  bullets?: string[];
  single?: string;
  skillPills?: string[];
  ladder?: { role: string; date: string; desc: string }[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sourcetrace",
    company: "SourceTrace",
    meta: "Cambridge, Massachusetts · Agtech",
    role: "Digital Growth Specialist",
    dates: "Sep 2025 — Present",
    current: true,
    badges: [
      { label: "Current Seat", variant: "live" },
      { label: "Full-time · Remote", variant: "neutral" },
    ],
    brandRgb: "22, 128, 60",
    logo: "/assets/logos/sourcetrace.png",
    tags: ["current", "saas"],
    skills: ["search", "campaigns"],
    bullets: [
      "Growth seat at SourceTrace, whose DATAGREEN platform powers farm management, supply-chain traceability, and sustainability across 28 countries.",
      "Shape how the product is discovered and explained — search, content, and campaigns around deforestation-rule readiness and smallholder supply chains.",
      "Read channel performance and shift effort toward work that creates pipeline.",
    ],
    skillPills: ["Search & SEO", "Demand Campaigns", "Supply-Chain Traceability", "Pipeline Analytics"],
  },
  {
    id: "renga",
    company: "Renga Technologies Limited",
    meta: "Nairobi County, Kenya · Fintech & IT (Est. 2018)",
    role: "Digital Marketing Strategist",
    dates: "Aug 2024 — Present",
    current: true,
    badges: [
      { label: "Current · Concurrent", variant: "live" },
      { label: "Full-time · Remote", variant: "neutral" },
    ],
    brandRgb: "29, 78, 216",
    logo: "/assets/logos/renga.png",
    tags: ["current", "saas"],
    skills: ["search", "campaigns"],
    bullets: [
      "Strategy for a privately held fintech and IT firm serving Africa and South Asia — consulting, software, security, and the Renga Finsuite platform for transfers, credit, and insurance.",
      "Digital marketing and analytical work: where the company shows up, what it says, and how campaigns convert.",
    ],
    skillPills: ["Marketing Strategy", "Analytical Work", "Fintech & IT", "Africa & South Asia"],
  },
  {
    id: "aurigastar",
    company: "Aurigastar",
    meta: "Bengaluru, India · B2B & SaaS ABM (Est. 2016)",
    role: "Digital Marketing Executive",
    dates: "May 2025 — Jul 2025",
    badges: [{ label: "Full-time · Remote · 3 months", variant: "neutral" }],
    brandRgb: "109, 40, 217",
    logo: "/assets/logos/aurigastar.png",
    tags: ["saas"],
    skills: ["campaigns"],
    bullets: [
      "Full-time engagement with a Bengaluru practice built around intent data and account-based marketing for B2B and SaaS companies.",
      "Supported campaign and content delivery inside that account-based motion.",
    ],
    skillPills: ["Account-Based Marketing", "Intent Data", "B2B SaaS"],
  },
  {
    id: "instasafe",
    company: "InstaSafe",
    meta: "Zero Trust Security SaaS · Founded 2012",
    role: "Channel & Demand Marketing",
    dates: "Jan 2024 — Jan 2025",
    badges: [
      { label: "4-Role Progression", variant: "accent" },
      { label: "On-site · Bengaluru", variant: "neutral" },
    ],
    brandRgb: "2, 132, 199",
    logo: "/assets/logos/instasafe.svg",
    tags: ["saas"],
    skills: ["search", "campaigns", "tools"],
    ladder: [
      {
        role: "Channel Development",
        date: "Aug 2024 — Jan 2025 · Full-time · 6 mos",
        desc: "Partner programs for resellers, MSSPs and alliances. Skills: channel design and SaaS.",
      },
      {
        role: "Digital Marketing Associate",
        date: "May 2024 — Aug 2024 · Full-time",
        desc: "Keyword research, campaign management and marketing presentations.",
      },
      {
        role: "Quality Assurance Intern",
        date: "Mar 2024 — May 2024 · Internship",
        desc: "Quality-assurance standards and analysis.",
      },
      {
        role: "Digital Marketing Intern",
        date: "Jan 2024 — Mar 2024 · Internship",
        desc: "SEO and digital marketing communications.",
      },
    ],
  },
  {
    id: "fiverr",
    company: "Fiverr",
    meta: "Independent Client Practice",
    role: "Freelance",
    dates: "Aug 2017 — Mar 2022",
    badges: [{ label: "Part-time · Remote · 4 yrs 8 mos", variant: "neutral" }],
    brandRgb: "29, 191, 115",
    logo: "/assets/logos/fiverr.png",
    tags: ["early"],
    skills: ["search", "campaigns", "tools"],
    single: "Independent client work across digital marketing, content, and web execution over nearly five years.",
  },
  {
    id: "crushaders",
    company: "Crushaders Tech Solution LLP",
    meta: "Bhubaneswar, Odisha",
    role: "Digital Marketing Intern",
    dates: "Jan 2019 — May 2019",
    badges: [{ label: "Internship · On-site", variant: "neutral" }],
    brandRgb: "225, 29, 72",
    logo: "/assets/logos/crushaders.webp",
    tags: ["early"],
    skills: ["tools", "campaigns"],
    single: "WordPress, Instagram and related digital marketing.",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  logo: string;
  status: string;
  category: "seo" | "ai" | "content" | "security";
  tag: string;
  credentialId?: string;
  url: string;
}

export const FLAGSHIP_CERTS: Certification[] = [
  {
    title: "Claude 101",
    issuer: "Anthropic",
    logo: "/assets/logos/anthropic.png",
    status: "Verified",
    category: "ai",
    tag: "AI Fluency",
    url: "https://verify.skilljar.com/c/zvgcmribbmqp",
  },
  {
    title: "AI Search Operating System",
    issuer: "Semrush",
    logo: "/assets/logos/semrush.png",
    status: "Active · Valid 2027",
    category: "ai",
    tag: "AI & Search",
    url: "https://static.semrush.com/academy/certificates/bb0a81deae/bhuban-chand_37.pdf",
  },
  {
    title: "International SEO",
    issuer: "Semrush",
    logo: "/assets/logos/semrush.png",
    status: "Active · Valid 2027",
    category: "seo",
    tag: "Global Search",
    url: "https://static.semrush.com/academy/certificates/f5116c72f3/bhuban-chand_30.pdf",
  },
  {
    title: "Ahrefs Certification",
    issuer: "Ahrefs",
    logo: "/assets/logos/ahrefs.png",
    status: "Active Credential",
    category: "seo",
    tag: "Search Intelligence",
    url: "https://ahrefs.com/academy/certificate/b1c28507046f4af0943f67cd8c9c1edd",
  },
  {
    title: "Competitor Analysis with Semrush",
    issuer: "Semrush",
    logo: "/assets/logos/semrush.png",
    status: "2025",
    category: "seo",
    tag: "Market Intelligence",
    url: "https://static.semrush.com/academy/certificates/fbb85bcdb2/bhuban-chand_2.pdf",
  },
  {
    title: "Career Essentials in Cybersecurity",
    issuer: "Microsoft & LinkedIn",
    logo: "/assets/logos/microsoft.png",
    status: "2024",
    category: "security",
    tag: "Security SaaS",
    url: "https://www.linkedin.com/learning/certificates/e2c7f6f1f391d4ad7ad4a364029938946b14422f3e6ffe837ecd593ca7f2ed77/",
  },
  {
    title: "Career Essentials in Sustainable Tech",
    issuer: "Microsoft & LinkedIn",
    logo: "/assets/logos/microsoft.png",
    status: "2024",
    category: "ai",
    tag: "Agtech & Sustainability",
    url: "https://www.linkedin.com/learning/certificates/ec732e4f18629dd04dca8f4995ec3b6b07181da3331ee3cc8af9f78351b6bb17/",
  },
  {
    title: "Canva Essentials",
    issuer: "Canva",
    logo: "/assets/logos/canva.png",
    status: "2025",
    category: "content",
    tag: "Design Systems",
    credentialId: "4778d1",
    url: "https://canva.com/designschool/certification-award/4778d12b-ad13-4c3a-9f29-f8053941d153",
  },
  {
    title: "AI in the Classroom",
    issuer: "Canva",
    logo: "/assets/logos/canva.png",
    status: "2025",
    category: "ai",
    tag: "Applied AI",
    credentialId: "258509",
    url: "https://canva.com/designschool/certification-award/25850981-c4d5-4fd9-858a-cacf4d40331e",
  },
];

export interface CertArchiveGroup {
  groupTitle: string;
  items: { title: string; issuer: string; logo: string; year: string; url?: string; id?: string }[];
}

export const CERT_ARCHIVE_GROUPS: CertArchiveGroup[] = [
  {
    groupTitle: "Search & SEO Mastery",
    items: [
      { title: "Marketing Tools: SEO", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/cfcfa9b0cb30f7416095f4e04d1d0c937f07f5891feb6f3f6c6a091b29f0a1e8/" },
      { title: "Advanced SEO: Search Factors", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/500d4f901a8f255fce3f8e6bd0533fa9306c96df548cb82d074194b6ec643a1c/" },
      { title: "SEO: Competitive Analysis", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/f765af0ad7da97c70c1e102b1d220bf453a86a4ec6e24d944bd289ad12fffd85/" },
      { title: "SEO: Keyword Strategy", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/ad38426e124a3dae67c84d365db1ba0446d0285aae4e76fc2907ea1bf22461fb/" },
      { title: "Marketing Strategy: SEO Content Writing", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/63b9fb0f649400a595ad99f98cb3b9ef29a3fa3c3f58c3c3649f202530dea46d/" },
      { title: "SEO Foundations", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/bb4f7aca87d3bf686dca2af14bd7627f49cd5fc336669435d94924d6e946a039/" },
      { title: "SEO: Videos", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/bfc65891bf891cea17a3dd5a3936cf834b387bafc7f7a33596f4bfc06d49c78f/" },
      { title: "Learning YouTube SEO", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/ca1ca2dcf4f8805d592641c0c86d66568e98f3667a9c56592ed25f724d4a4bea/" },
    ],
  },
  {
    groupTitle: "B2B Marketing, Content & Demand",
    items: [
      { title: "Content Marketing: Blogging for Business", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/aefdfabd71d1632fade015ae68eb40f287c693b25994c11201c22f5f1188d799/" },
      { title: "Content Marketing for Social Media", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/c558b31716a16310162f2a6679af1ba9d30214ba03096fcedf12e48589196138/" },
      { title: "Content Marketing: ROI", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/52f935f2df39b9f617093fad2a8ca32ef053532ab7ea8c2b7d996ef4bb8ebc33/" },
      { title: "Content Marketing: Distribution Strategy", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/393b6c11b1394f86316df00e60ec6a1eefd1b6df3443c7e9bca72c44a0c6cd15/" },
      { title: "B2B Marketing Foundations", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/8feabb1adc9e844cedb70d48b8929f0d2c53055468c43e44f96f1d2023a15ed3/" },
      { title: "Digital Marketing Foundations", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/7d86e72081bf516dc445b98cc801b29d5d74025c8bcd95884e03bd09b57b3fbf/" },
      { title: "Social Media Marketing: Content Batching & Repurposing", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/8c89a059cdc0bf157b7f0c86eb18c78f2c23f482b611ca7f7c484620c812cc74/" },
      { title: "Cold Email Prospecting", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/0f32ca4e1216b22686da4e1bb98676313fb28ed1bb49f106d7fcaeabe4d3087c/" },
      { title: "Email Marketing: Strategy and Optimization", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/767c0327f25d07f833bdd4a26de53e1e765f42f117ca21414dd117a29babc06c/" },
      { title: "Email Marketing: Drip Campaigns", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/691264e4cd0402c5a4b685873e26d722d8afe526868bc8f85de93823f423fd86/" },
      { title: "Content Marketing: Newsletters", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/4f2d4c4270f363365f498bd47c71adadb3a73f8c7f378c8b922ada94477cb74c/" },
      { title: "Email and Newsletter Marketing Foundations", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/dbbc714598861f23e8b4079715f5aab1256b406e8e16d71e5c7480aebf331b8e/" },
      { title: "Strategies for Creating Viral Short Form Content", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/a9555f383a6f0692599e69ba6ae5489a7de1a9c2d6572bf763babfe4b059783b/" },
      { title: "Market Research Foundations", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/3c73f134213cfffba2524ea651edb762cd9c5fe8b15600165e31af4584e43a68/" },
    ],
  },
  {
    groupTitle: "Cybersecurity & Cloud",
    items: [
      { title: "Cybersecurity Awareness: Cloud Security", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/82c9ff9606cb1d1c29363653e05a802299ccfd7e96a07d8255c8cf9e1b5da467/" },
      { title: "Cybersecurity Foundations", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/0630d68c9e0af09b19b64825ce7ef9e81a54f9aed831fac068f5a9bae90ca986/" },
      { title: "The Cybersecurity Threat Landscape", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/b602435017b466c0a9981345dd28e1d2ac9c1f9fb1e87665187263dccacafe21/" },
      { title: "Cybersecurity Awareness: Ransomware", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/d3952ad6f521467f9b45566746d4f37b07a6c9bd9bb6ce70fdf1512ecd8a389f/" },
      { title: "Cybersecurity Awareness: IoT Devices", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/b23abeba0ab4f70f8eb79c1c2dca9b8f53da20766ad816abbc450876f3eb8036/" },
      { title: "Cybersecurity Awareness: Web3, Crypto, and NFTs", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/9e9ae843bb000777421026e69c32766f0601ca232f491fa4b3a8a0edc4f18dac/" },
      { title: "Cybersecurity at Work", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/3de26a163cab38b058807f70ab7f82e71053e88a79f0c21b30ecd77c13da8487/" },
      { title: "Cybersecurity Awareness: Terminology", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/d432a3c76dda7a0f27ee6de0f4dca6666ecd3bdbd7125681e635e28c8a0c20a5/" },
    ],
  },
  {
    groupTitle: "Sustainability, Global Strategy & AI",
    items: [
      { title: "Improving Insights with OpenAI's Advanced Data Analysis", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/1146712b5cd130bb74918d163fbbb9f26e596e5c203bdad1cc767d6dbcbba410/" },
      { title: "Sustainability Strategies", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/dc5d63e68919824fbed8efc3719588bde6f72eee863d6aeea7d1623a413acae9/" },
      { title: "Including Sustainability in Your Cloud Strategy", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/298185e87b80bb1f9daa6d8770ee412d05a55456334ec90aaef70ebef3dad66f/" },
      { title: "Sustainability as an Innovation Opportunity", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/40951e6fb8a2eb70c1b7fabef31b47d486aa34e2f817932a81ad2af9cd456b69/" },
      { title: "Closing the Green Skills Gap", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/94fdd8cc185e00ec3c2ea7bf84f86318ce88bebafe7fc43e29ea0fa1ebb4991f/" },
      { title: "Sustainability Foundations: Core Concepts", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/941ee1d82055e047b4d4bd50a2e39a39cc3733db6a53c69b82e83819c4f01120/" },
      { title: "Global Strategy", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/61a10f0e6f0c944544157c226589b3e062badc55c18cc42c27164962599f1115/" },
    ],
  },
  {
    groupTitle: "CRM, Finance, Tools & Cross-Cultural Leadership",
    items: [
      { title: "Learning Zoho CRM", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/1269cc19c44797d877f172e8de1a9227f61863113da5c2af08dbc1e35a05160e/" },
      { title: "Financial Market Expert", issuer: "Elearnmarkets", logo: "/assets/logos/elearnmarkets.png", year: "Verified" },
      { title: "Advanced Excel Online", issuer: "Elearnmarkets", logo: "/assets/logos/elearnmarkets.png", year: "2021", id: "ELM-109895" },
      { title: "Digital Literacy Work With Computer", issuer: "Microsoft", logo: "/assets/logos/microsoft.png", year: "2019", url: "https://www.linkedin.com/in/bhubanchand/overlay/Certifications/1099871338/treasury/?profileId=ACoAACDDGX8B2vKrnv4FaMi8QA9vrrMwBCHGrvs" },
      { title: "Working Globally as an Individual Contributor", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/f04486cdd526f9d70bd1627cd882451ff0bfb5770e5ac6d4386cdd23f815c9f1/" },
      { title: "Communicating Across Cultures Virtually", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/4a342b0fc7bed442920f6516b91ac118d05a401c33598e6f3015f255f7bcb275/" },
      { title: "Effective Collaboration Across Teams", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/8d437e2e0c76bf5b3e23409ea9523196e66213f05401cf5fc220795005c9f240/" },
      { title: "Digital Body Language & Business Writing", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/b1c618b81c0cd7d081b409bad07b969425e374a140abe9a7b21bf9ca1c319960/" },
      { title: "Editing and Proofreading Made Simple", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/21d0ccbf87a6f5eed301035fea3a1826ece013627af018580c7679dc66675d4b/" },
      { title: "PowerPoint: Audio and Video & Word Mail Merge", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/a865b1baefffbb1d9e795bbf7c131fc7ddc23ee425a4800b694f38178b95b0b9/" },
      { title: "Animating in 2D: Breakdowns and Thumbnails", issuer: "LinkedIn", logo: "/assets/logos/linkedin.png", year: "2024", url: "https://www.linkedin.com/learning/certificates/9b156c4a0cbd2cb210c85ec9d30bb87dd39c1e528161d83001a6803b50b36db0/" },
    ],
  },
];

export const EDUCATION = [
  {
    school: "Indira Gandhi National Open University",
    degree: "Bachelor of Arts, Economics · Communication · Teamwork",
    year: "2019 — 2022",
  },
  {
    school: "Dr. Lankapalli Bullayya College",
    degree: "BPP, Social Sciences & General Mathematics · Visakhapatnam",
    year: "2019",
  },
  {
    school: "St. Thomas Convent School, Balasore",
    degree: "Secondary Education",
    year: "2013 — 2015",
  },
  {
    school: "St. Mary’s Convent School",
    degree: "Primary & Middle School",
    year: "2011 — 2013",
  },
];

export const LANGUAGES = [
  { name: "Odia", level: "Native", pct: 100 },
  { name: "Hindi", level: "Full professional", pct: 95 },
  { name: "English", level: "Professional working", pct: 90 },
];
