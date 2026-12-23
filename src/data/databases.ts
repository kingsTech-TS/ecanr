export type Database = {
  id: number
  name: string
  category: string
  description: string
  features: string[]
  subjects: string[]
  /** College departments this resource is listed under in the discipline filter. */
  disciplines: string[]
  logo: string
  url: string
  stats: Record<string, string | number>
}

export const databases: Database[] = [
  {
    id: 1,
    name: "JSTOR",
    category: "Multidisciplinary",
    description:
      "Digital library with thousands of academic journals, books, and primary sources across multiple disciplines including arts, sciences, and humanities.",
    features: ["Full-text articles", "Historical archives", "Primary sources", "Citation tools"],
    subjects: ["Arts & Humanities", "Social Sciences", "Science & Mathematics", "Business & Economics"],
    disciplines: ["Agricultural Extension and Management", "Aquapreneurial Studies", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/JSTOR.png",
    url: "https://www.jstor.org/",
    stats: { articles: "12M+", journals: "3,000+", books: "75,000+" },
  },
  {
    id: 21,
    name: "Research4Life",
    category: "Research Access Programs",
    description:
      "Provides access to five research programs (HINARI, AGORA, OARE, ARDI, and GOALI) supporting research in health, agriculture, environmental science, development, innovation, and law in developing countries.",
    features: [
      "Access to peer-reviewed journals",
      "Global research collaboration",
      "Thematic portals",
      "Free/low-cost access for eligible institutions",
    ],
    subjects: ["Health", "Agriculture", "Environment", "Innovation", "Law"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/research.png",
    url: "https://login.research4life.org/tacgw/login.cshtml",
    stats: { programs: 5, institutions: "10,000+", countries: "120+" },
  },
  {
      id: 22,
      name: "Ajol",
      category: "African Journals",
      description:
          "African Journals Online (AJOL) hosts peer-reviewed academic journals from Africa, focused on African research across a wide range of disciplines.",
      features: ["Open access journals", "African-focused content", "Health and social sciences", "Search and browse tools"],
      subjects: ["Health", "Agriculture", "Social Sciences", "African Studies"],
      disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
      logo: "/AJOL.png",
      url: "https://www.ajol.info/index.php/ajol",
      stats: { journals: "500+", countries: "30+", disciplines: "10+" }
  },
  {
    id: 25,
    name: "DOAJ",
    category: "Open Access Journals",
    description:
      "The Directory of Open Access Journals (DOAJ) is an online index that provides access to high-quality, peer-reviewed open access journals from around the world.",
    features: ["Free access", "Peer-reviewed journals", "Multidisciplinary", "Advanced search tools"],
    subjects: ["Science", "Technology", "Medicine", "Social Sciences", "Humanities"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/DOAJ.png",
    url: "http://www.doaj.org",
    stats: { journals: "20,000+", countries: "130+", disciplines: "15+" },
  },

  {
    id: 2,
    name: "Science.gov",
    category: "Multidisciplinary",
    description:
      "A US government gateway offering one-stop access to 60+ scientific databases and over 2,200 portals across 13 federal science agencies, covering 200 million+ pages of research and technical information.",
    features: [
      "Federated real-time search",
      "Clustered results by topic/date",
      "Alerts & email notifications",
      "Advanced/Basic search filters",
      "Full-text & citation results",
    ],
    subjects: [
      "Science",
      "Technology",
      "Engineering",
      "Medicine",
      "Agriculture",
      "Environmental Sciences",
      "Energy",
      "Mathematics",
    ],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Technology", "Crop Production Technology", "Environmental Technology", "Forest Management and Wood Technology", "Marine Technology", "Agricultural Biotechnology"],
    logo: "/sci_gov.png",
    url: "https://www.science.gov",
    stats: {
      databases: "60+",
      pages: "200M+",
      agencies: "13+",
    },
  },

  {
    id: 3,
    name: "ERIC",
    category: "Education",
    description:
      "Topics in education, from early childhood education to higher education and special education, and includes both scholarly and grey literature.",
    features: ["Peer-reviewed articles", "Grey literature", "Full-text PDFs", "Advanced search tools"],
    subjects: [
      "Early Childhood Education",
      "K-12 Education",
      "Higher Education",
      "Special Education",
      "Educational Policy",
    ],
    disciplines: ["Agricultural Extension and Management"],
    logo: "/ERIC.png",
    url: "https://eric.ed.gov/",
    stats: { articles: "1.6M+", journals: "500+", reports: "300k+" },
  },

  {
    id: 4,
    name: "HathiTrust Digital Library",
    category: "Humanities & Social Sciences",
    description:
      "A partnership of academic and research institutions, HathiTrust offers a collection of millions of titles digitized from libraries around the world, covering disciplines like history, literature, law, education, and more.",
    features: ["Full-text search", "Digitized books and journals", "Public domain access", "Scholarly content"],
    subjects: ["History", "Literature", "Law", "Arts", "Education", "Religion", "Social Sciences"],
    disciplines: ["Agricultural Extension and Management", "Wildlife Management and Eco-Tourism"],
    logo: "/hatii.png",
    url: "https://www.hathitrust.org/",
    stats: { books: "18M+", publicDomain: "7.5M+", partners: "80+" },
  },

  {
    id: 5,
    name: "arXiv",
    category: "Science & Engineering Preprints",
    description:
      "An open-access archive for scholarly articles in physics, mathematics, computer science, quantitative biology, finance, and related fields, providing preprints freely available to the public before formal peer review.",
    features: ["Preprints", "Full-text access", "Daily updates", "Advanced search", "Open-access"],
    subjects: [
      "Physics",
      "Mathematics",
      "Computer Science",
      "Quantitative Biology",
      "Quantitative Finance",
      "Statistics",
      "Electrical Engineering",
    ],
    disciplines: ["Agricultural and Bio-resources Engineering", "Marine Technology", "Agricultural Biotechnology"],
    logo: "/arX.png",
    url: "https://arxiv.org",
    stats: { articles: "2.3M+", categories: "8+", subPerMonth: "15,000+" },
  },

  {
    id: 6,
    name: "UNdata",
    category: "Global Statistics",
    description:
      "A centralized gateway to statistical databases compiled by the United Nations and its agencies, covering demographics, economics, health, education, environment, and sustainable development worldwide.",
    features: ["International datasets", "Country profiles", "Time series data", "Visualizations", "Free access"],
    subjects: ["Demographics", "Economics", "Health", "Education", "Environment", "Development"],
    disciplines: ["Agricultural Extension and Management", "Aquapreneurial Studies", "Environmental Technology", "Fisheries Technology"],
    logo: "/UNdata.png",
    url: "https://data.un.org",
    stats: { datasets: "60+", countries: "200+", indicators: "1,000+" },
  },
  // {
  //     id: 7,
  //     name: "LawPavilion",  //     category: "Law & Legal Studies",
  //     description:
  //         "Nigeria's premier digital and offline legal research platform, offering access to a vast repository of case law, legislation, and legal analytics — trusted by courts, law firms, and institutions.",
  //     features: ["Offline access", "Judicial precedents", "Legal analytics", "Case citation tools"],
  //     subjects: ["Law", "Jurisprudence", "Constitutional Law", "Commercial Law", "Legal Practice"],
  //     logo: "/lawP.png",
  //     url: "/restricted",
  //     color: "from-indigo-700 to-indigo-800",
  //     stats: { cases: "100k+", laws: "1,000+", courts: "Nigerian courts" },
  // },

  {
    id: 8,
    name: "SSRN",
    category: "Working Papers & Preprints",
    description:
      "Repository of working papers and forthcoming articles in a wide range of disciplines including economics, law, and health sciences.",
    features: ["Preprints", "Early research", "Downloadable papers", "Author profiles"],
    subjects: ["Social Sciences", "Economics", "Law", "Business", "Political Science", "Humanities", "Health Sciences"],
    disciplines: ["Agricultural Extension and Management", "Aquapreneurial Studies"],
    logo: "/SSR.png",
    url: "https://www.ssrn.com/index.cfm/en/",
    stats: { papers: "1M+", authors: "600K+", downloads: "150M+" },
  },
  {
    id: 9,
    name: "OAIster",
    category: "Open Access Catalog",
    description:
      "Union catalog of millions of records representing open access resources worldwide, maintained by OCLC.",
    features: ["Open access", "Theses & dissertations", "Archival documents", "Multilingual records"],
    subjects: ["Arts", "Humanities", "Sciences", "Engineering", "Social Sciences"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/OCLC.png",
    url: "https://www.oclc.org/en/oaister.html",
    stats: { records: "50M+", institutions: "1,500+", countries: "100+" },
  },
  {
    id: 10,
    name: "Europe PMC",
    category: "Life Sciences",
    description: "European-based repository for life sciences articles, books, patents, and clinical guidelines.",
    features: ["Full-text access", "PubMed linkage", "Grant info", "Preprints"],
    subjects: ["Life Sciences", "Biomedical Sciences", "Medicine"],
    disciplines: ["Animal Health and Production Technology", "Agricultural Biotechnology"],
    logo: "/PMC.png",
    url: "https://europepmc.org",
    stats: { articles: "42M+", grants: "800k+", preprints: "500k+" },
  },
  {
    id: 11,
    name: "EconBiz",
    category: "Economics & Business",
    description:
      "Academic search portal for economics and business studies, offering access to articles, working papers, and journals.",
    features: ["Research articles", "Open access", "Working papers", "Conference papers"],
    subjects: ["Economics", "Business Studies", "Management", "Marketing", "Finance"],
    disciplines: ["Agricultural Extension and Management", "Aquapreneurial Studies"],
    logo: "/Econ.png",
    url: "https://www.econbiz.de",
    stats: { records: "1.1M+", institutions: "200+", countries: "50+" },
  },
  {
    id: 12,
    name: "CIA World Factbook",
    category: "Geopolitics & Statistics",
    description:
      "Comprehensive source of country data including geography, demographics, government, economy, and military.",
    features: ["Country profiles", "Statistical data", "Comparative rankings", "Interactive maps"],
    subjects: ["Geography", "Demographics", "Economy", "Military", "Government", "Infrastructure"],
    disciplines: ["Agricultural Extension and Management", "Environmental Technology"],
    logo: "/fact.png",
    url: "https://www.cia.gov/the-world-factbook",
    stats: { countries: "260+", variables: "100+", updates: "Weekly" },
  },
  {
    id: 13,
    name: "OATD",
    category: "Theses & Dissertations",
    description:
      "Index of graduate-level theses and dissertations freely available in full-text online from around the world.",
    features: ["Open access", "Graduate research", "Multilingual", "Global institutions"],
    subjects: ["Humanities", "Sciences", "Engineering", "Education", "Social Sciences"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/Theses.png",
    url: "https://oatd.org",
    stats: { records: "4.5M+", institutions: "1,100+", countries: "100+" },
  },
  {
    id: 14,
    name: "NASA ADS",
    category: "Astronomy & Astrophysics",
    description: "Digital library for research in astronomy, astrophysics, and related fields, maintained by NASA.",
    features: ["Full-text PDFs", "Citation indexing", "Bibliographic tools", "Preprints"],
    subjects: ["Astronomy", "Astrophysics", "Space Science"],
    disciplines: ["Environmental Technology"],
    logo: "/astro.png",
    url: "https://ui.adsabs.harvard.edu",
    stats: { articles: "15M+", citations: "200M+", journals: "1,000+" },
  },
  {
    id: 15,
    name: "ScienceOpen",
    category: "Open Access Science",
    description:
      "Research and publishing platform providing open access content and peer review across all areas of science.",
    features: ["Open access", "Peer review", "Research metrics", "Networking"],
    subjects: ["Astronomy", "Astrophysics", "Space Science", "Physics", "Geophysics"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/sci_Open.png",
    url: "https://www.scienceopen.com",
    stats: { articles: "90M+", authors: "25M+", journals: "30,000+" },
  },
  {
    id: 16,
    name: "Project Gutenberg",
    category: "Literature & Humanities",
    description:
      "Digital library of over 60,000 free eBooks, primarily consisting of classic literature, historical texts, and philosophy.",
    features: ["Free eBooks", "Classic literature", "Downloadable formats", "Public domain works"],
    subjects: ["Literature", "History", "Philosophy", "Religion", "Classic Texts"],
    disciplines: [],
    logo: "/Project.png",
    url: "https://www.gutenberg.org",
    stats: { books: "60,000+", languages: "60+", formats: "Kindle, Plain Text" },
  },
  {
    id: 17,
    name: "Chronicling America",
    category: "History & Journalism",
    description:
      "Historic American newspapers archive from the Library of Congress, offering access to digitized newspapers from 1789–1963.",
    features: ["Historic newspapers", "Searchable pages", "Archival materials", "Free access"],
    subjects: ["History", "Journalism", "American Studies", "Social Issues"],
    disciplines: [],
    logo: "/Chronic.png",
    url: "https://chroniclingamerica.loc.gov",
    stats: { newspapers: "20M+ pages", years: "1789–1963", states: "40+" },
  },
  {
    id: 18,
    name: "BioRxiv",
    category: "Biological Sciences",
    description: "Preprint server for biology, offering early access to research papers before peer review.",
    features: ["Preprints", "Early access", "Downloadable PDFs", "DOIs"],
    subjects: ["Biology", "Genetics", "Neuroscience", "Ecology", "Bioinformatics"],
    disciplines: ["Agricultural Biotechnology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Fisheries Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/Bio.png",
    url: "https://www.biorxiv.org",
    stats: { preprints: "100,000+", subjects: "30+", downloads: "10M+" },
  },
  {
    id: 19,
    name: "MedRxiv",
    category: "Health & Medical Sciences",
    description: "Preprint server for health sciences, providing early access to clinical and medical research papers.",
    features: ["Medical preprints", "Open access", "DOIs", "Updated versions"],
    subjects: ["Medicine", "Genetics", "Neuroscience", "Ecology", "Bioinformatics"],
    disciplines: ["Animal Health and Production Technology"],
    logo: "/medR.png",
    url: "https://www.medrxiv.org",
    stats: { preprints: "40,000+", categories: "20+", updates: "Daily" },
  },
  {
    id: 20,
    name: "OAPEN",
    category: "Humanities & Social Sciences",
    description:
      "Online library and publication platform for open access books, mainly in the fields of humanities and social sciences.",
    features: ["Open access books", "Peer-reviewed", "Searchable catalog", "Multilingual content"],
    subjects: ["Humanities", "Social Sciences", "Arts", "Cultural Studies", "History"],
    disciplines: ["Agricultural Extension and Management", "Aquapreneurial Studies", "Wildlife Management and Eco-Tourism"],
    logo: "/open_Acc.png",
    url: "https://oapen.org/",
    stats: { books: "25,000+", publishers: "300+", languages: "15+" },
  },
  {
      id: 23,
      name: "EBSCO",
      category: "Multidisciplinary",
      description:
          "A comprehensive research platform offering access to academic journals, magazines, books, and other resources across disciplines like biology, chemistry, engineering, physics, psychology, and religion.",
      features: ["Full-text journals", "Searchable databases", "Academic ebooks", "Research alerts"],
      subjects: ["Biology", "Chemistry", "Engineering", "Physics", "Psychology", "Religion"],
      disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
      logo: "/EBSCO.png",
      url: "https://www.ebsco.com/",
      stats: { articles: "15M+", journals: "2,000+", ebooks: "300k+" }
  },
  {
    id: 24,
    name: "DOAB",
    category: "Open Access Books",
    description:
      "The Directory of Open Access Books (DOAB) is a discovery service for open access, peer-reviewed books across a wide range of academic subjects.",
    features: ["Free access", "Peer-reviewed books", "Multidisciplinary", "Search and browse tools"],
    subjects: ["Humanities", "Social Sciences", "Science", "Technology", "Medicine"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/doab.png",
    url: "http://www.doabooks.org",
    stats: { books: "60,000+", publishers: "600+", subjects: "30+" },
  },
  {
  id: 26,
  name: "Dietetics Academy",
  category: "Nutrition / Dietetics Resource",
  description:
    "Dietetics Academy offers a comprehensive, topic-wise collection of dietetics notes and resources across core nutrition, food science, public & clinical nutrition, and related subjects.",
  features: [
    "Topic-wise dietetics notes",
    "Searchable content",
    "Wide subject coverage (nutrition, food safety, research, etc.)",
    "Free educational resource"
  ],
  subjects: [
    "Nutritional Biochemistry",
    "Food Science & Safety",
    "Public & Clinical Nutrition",
    "Research in Dietetics"
  ],
  disciplines: ["Agricultural Technology", "Animal Health and Production Technology"],
  logo: "/Diet.PNG",
  url: "https://dietetics.academy/",
  stats: {
    articles: "800+",
    subjects: "9+",
     books: "N/A",
  }
},
{
  id: 27,
  name: "Socio Health",
  category: "Health / Social Health Resource",
  description:
    "Socio Health is a platform focused on social determinants of health, equity, and related social-health issues.",
  features: [
    "Content on social determinants of health",
    "Social health & equity focus",
    "Articles / policy / research content",
    "Resource on social & health intersection"
  ],
  subjects: [
    "Social Determinants of Health",
    "Health Equity",
    "Public Health",
    "Social Policy"
  ],
  disciplines: ["Agricultural Extension and Management"],
  logo: "/Soc.PNG",
  url: "https://socio.health/",
  stats: {
    articles: "1272",
    subjects: "10",
    courses: "37+"
  }
},
{
  id: 28,
  name: "Free Medical Journals",
  category: "Open Access Journal Aggregator",
  description:
    "Free Medical Journals (by Amedeo) provides free access / listings to over 4,000 medical journals, with alerts and journal updates.",
  features: [
    "Free access / listings to many medical journals",
    "Daily updates on new journals",
    "Journal alert / subscription service",
    "Aggregated indexing"
  ],
  subjects: [
    "Medicine",
    "Clinical Health",
    "Medical Research",
    "Biomedical Sciences"
  ],
  disciplines: ["Animal Health and Production Technology"],
  logo: "/free+.png",
  url: "http://www.freemedicaljournals.com/",
  stats: {
    journals: "4000+",
    updateFrequency: "Daily",
    contentType: "Aggregator"
  }
},
{
  id: 29,
  name: "HINARI",
  category: "Health Research Access Program",
  description:
    "HINARI (Health InterNetwork Access to Research Initiative) provides access to thousands of journals, books, and databases in biomedical and health sciences for institutions in low- and middle-income countries.",
  features: [
    "Access to thousands of health journals and e-books",
    "Covers biomedical, nursing, and related sciences",
    "Supports health institutions in developing countries",
    "Part of the Research4Life partnership"
  ],
  subjects: [
    "Medicine",
    "Public Health",
    "Biomedical Sciences",
    "Clinical Research"
  ],
  disciplines: ["Animal Health and Production Technology", "Agricultural Biotechnology"],
  logo: "/Hin.PNG",
  url: "https://www.research4life.org/about/programs/hinari/",
  stats: {
    journals: "16,000+",
    books: "63,000+",
    contentType: "Health"
  }
},
{
  id: 30,
  name: "AGORA",
  category: "Agricultural Research Access Program",
  description:
    "AGORA (Access to Global Online Research in Agriculture) provides access to scientific research in agriculture, food, nutrition, environment, and related biological and social sciences for developing countries.",
  features: [
    "Thousands of journals and e-books in agriculture and food science",
    "Supports agricultural and environmental research",
    "FAO-managed under Research4Life",
    "Access for developing country institutions"
  ],
  subjects: [
    "Agriculture",
    "Food Science",
    "Environmental Science",
    "Nutrition"
  ],
  disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Fisheries Technology", "Agricultural Biotechnology", "Forest Management and Wood Technology"],
  logo: "/Goa.PNG",
  url: "https://www.fao.org/agora/",
  stats: {
    journals: "Thousands",
    books: "Thousands",
    contentType: "Agricultural"
  }
},
{
  id: 31,
  name: "OARE",
  category: "Environmental Research Access Program",
  description:
    "OARE (Online Access to Research in the Environment) offers access to research literature in environmental sciences and related disciplines, supporting sustainable development and environmental management.",
  features: [
    "Over 30,000 environmental journals",
    "Access to scientific databases and reference works",
    "Supports environmental and sustainability research",
    "Part of the Research4Life initiative"
  ],
  subjects: [
    "Environmental Science",
    "Ecology",
    "Sustainability",
    "Earth Science",
  ],
  disciplines: ["Aquaculture Technology", "Fisheries Technology", "Marine Technology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
  logo: "/Oar.PNG",
  url: "https://www.unep.org/topics/environment-under-review/digital-library/online-access-research-environment-oare",
  stats: {
    journals: "30,000+",
    books: "130K+",
    database: "20"
  }
},
{
  id: 32,
  name: "ARDI",
  category: "Science & Technology Research Access Program",
  description:
    "ARDI (Access to Research for Development and Innovation) provides access to scientific and technical literature to support research and innovation in developing countries, focusing on applied sciences and engineering.",
  features: [
    "Access to scientific and technical research journals",
    "Supports innovation and development",
    "Managed by WIPO under Research4Life",
    "Focuses on applied science and technology"
  ],
  subjects: [
    "Engineering",
    "Technology",
    "Applied Sciences",
    "Innovation"
  ],
  disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Technology", "Marine Technology", "Agricultural Biotechnology"],
  logo: "/Ard.PNG",
  url: "https://www.wipo.int/en/web/ardi",
  stats: {
    journals: "1,000+",
    books: "N/A",
    publishers: "12"
  }
},
{
  id: 33,
  name: "GOALI",
  category: "Legal & Social Science Research Access Program",
  description:
    "GOALI (Global Online Access to Legal Information) provides access to academic legal information and research in law, social sciences, economics, and related disciplines for developing countries.",
  features: [
    "Access to legal and social science journals",
    "Covers law, politics, economics, and philosophy",
    "Supports education and justice sectors",
    "Part of the Research4Life partnership"
  ],
  subjects: [
    "Law",
    "Social Sciences",
    "Economics",
    "Political Science",
    "Accounting"
  ],
  disciplines: ["Agricultural Extension and Management", "Aquapreneurial Studies", "Wildlife Management and Eco-Tourism"],
  logo: "/Goali.PNG",
  url: "https://www.research4life.org/goali/",
  stats: {
    journals: "2,000+",
    books: "N/A",
    contentType: "Legal"
  }
},

{
    id: 34,
    name: "ScienceDirect",
    category: "Multidisciplinary",
    description:
        "Elsevier’s flagship platform for scientific, technical, and medical research — offering access to peer-reviewed journals, book chapters, and more across many disciplines.",
    features: ["Full-text journals & articles", "Book chapters & reference works", "Advanced search & filtering", "Research topic pages / insights"],
    subjects: ["Physical Sciences", "Engineering", "Life Sciences", "Health Sciences", "Social Sciences & Humanities"],
    disciplines: ["Agricultural and Bio-resources Engineering", "Agricultural Extension and Management", "Agricultural Technology", "Animal Health and Production Technology", "Crop Production Technology", "Aquaculture Technology", "Aquapreneurial Studies", "Fisheries Technology", "Marine Technology", "Agricultural Biotechnology", "Environmental Technology", "Forest Management and Wood Technology", "Wildlife Management and Eco-Tourism"],
    logo: "/sciD.PNG",
    url: "https://www.sciencedirect.com/",
    stats: { articles: "18M+", journals: "4,000+", ebooks: "30,000+" }
}




]

export const categories = [
  "All",
  // School of Agricultural Technology and Engineering (Iguoriakhi)
  "Agricultural and Bio-resources Engineering",
  "Agricultural Extension and Management",
  "Agricultural Technology",
  "Animal Health and Production Technology",
  "Crop Production Technology",
  // School of Aquaculture and Marine Technology (Agenebode)
  "Aquaculture Technology",
  "Aquapreneurial Studies",
  "Fisheries Technology",
  "Marine Technology",
  // School of Forestry and Environmental Technology (Uromi)
  "Agricultural Biotechnology",
  "Environmental Technology",
  "Forest Management and Wood Technology",
  "Wildlife Management and Eco-Tourism",
]

/** True when a database belongs to the given discipline ("All" matches everything). */
export function inCategory(db: Database, category: string) {
  if (category === "All") return true
  return db.disciplines.includes(category)
}
