import type { Work } from "./types";

// The lab index. Add new entries at the end with the next sequential id.
// Status changes (building → live) are the main way the site shows momentum.
export const works: Work[] = [
  {
    id: "IL-001",
    slug: "radar",
    name: "Radar",
    fullName: "AI Ürün Radarı",
    alternateName: "Sinyra",
    kind: "product",
    status: "live",
    seoTitle: "Radar (AI Ürün Radarı) — Daily AI product newsletter in Turkish",
    tagline: "New AI products and features, summarized in Turkish every weekday.",
    summary:
      "Radar (AI Ürün Radarı) is a free, ad-free daily email newsletter in Turkish. It scans 39 sources, selects real AI product, feature and model updates, and is sent on weekdays between 18:00 and 19:00 (Türkiye time).",
    description: [
      "Radar follows announcements from companies such as OpenAI, Google, Anthropic, Meta, Microsoft, AWS, Mistral, xAI, NVIDIA and Apple, along with publications such as TechCrunch, The Verge and Ars Technica.",
      "Only real product, feature and model updates are included. Guides, rumours and funding news are filtered out. Stories already sent are remembered for 45 days, so the same story is not repeated.",
      "Main stories say what changed, why it matters and who can use it; shorter items give only the headline. Every item links to its source. If there is no suitable news that day, no email is sent.",
      "The website has a sign-up form, a newsletter archive and an RSS feed. Every email includes a one-click unsubscribe link. The code is open source. The product was previously called Sinyra.",
    ],
    rationale:
      "Many AI announcements are guides, rumours or funding news, and most are in English. Radar picks out what actually changed in products and explains it in Turkish, with sources.",
    steps: [
      { title: "Collect", text: "39 company and publication sources are scanned." },
      { title: "Classify", text: "Product, feature and model updates are kept; everything else is filtered out." },
      { title: "Score", text: "Each update receives an impact score from 0 to 100." },
      { title: "Write", text: "The source page is read and the story is written in Turkish." },
      { title: "Check", text: "The text is compared with its source and corrected." },
      { title: "Send", text: "The newsletter is emailed on weekdays between 18:00 and 19:00." },
    ],
    facts: [
      { label: "Delivery", value: "Weekdays, 18:00–19:00 (TRT)" },
      { label: "Channel", value: "Email" },
      { label: "Sources", value: "39" },
      { label: "Language", value: "Turkish" },
      { label: "Price", value: "Free, no ads" },
      { label: "Archive", value: "Web and RSS" },
      { label: "Code", value: "Open source" },
      { label: "Previous name", value: "Sinyra" },
    ],
    areas: ["ai-products", "data-pipelines", "automation"],
    audience:
      "Product teams, developers and managers who need to follow the AI ecosystem and their competitors' product moves.",
    inLanguage: "tr",
    links: [
      { label: "Subscribe", href: "https://radar.ilyntlabs.com" },
      { label: "Source on GitHub", href: "https://github.com/ilynt/radar" },
    ],
    notes: [{ text: "New name and website; source code public on GitHub." }],
    software: {
      applicationCategory: "NewsApplication",
      operatingSystem: "Web, Email",
      price: "0",
      priceCurrency: "USD",
    },
  },
  {
    id: "IL-002",
    slug: "turkish-tool-calling-dataset",
    name: "Turkish tool-calling dataset",
    kind: "dataset",
    status: "building",
    tagline: "Training and evaluation data for models that call tools from Turkish requests.",
    summary:
      "A generation pipeline that produces examples mapping Turkish user requests to correct function calls, for training and evaluating the tool-calling ability of language models in Turkish.",
    description: [
      "Tool calling is a language model's ability to pick the right tool for a request and call it with valid arguments. Most training and evaluation data for this is in English.",
      "We are building a pipeline that generates examples made of a Turkish request, a set of function definitions and the expected call. Each example is checked for structural and argument correctness before it enters the dataset.",
      "The dataset will be published under the ILYNT Labs organization on Hugging Face.",
    ],
    rationale:
      "Building agents and automation for Turkish-speaking users requires models that call tools reliably from Turkish input. Measuring and improving that needs Turkish-specific data.",
    facts: [
      { label: "Type", value: "Dataset and generation pipeline" },
      { label: "Language", value: "Turkish" },
      { label: "Release", value: "Planned on Hugging Face" },
    ],
    areas: ["tool-calling", "agents", "data-pipelines", "developer-infrastructure"],
    audience: "Developers and researchers who train, fine-tune or evaluate Turkish language models and agent systems.",
    inLanguage: "tr",
    // No public link until the dataset is published.
    links: [],
    notes: [{ text: "Generation pipeline and quality checks in development." }],
  },
  {
    id: "IL-003",
    slug: "awesome-turkish-datasets",
    name: "Awesome Turkish Datasets",
    kind: "open-source",
    status: "live",
    seoTitle: "Awesome Turkish Datasets — Catalog of Turkish AI datasets",
    tagline: "A searchable, verified catalog of Turkish text, speech and vision datasets.",
    summary:
      "Awesome Turkish Datasets is an open catalog of 440 datasets for Turkish across language, speech, vision and multimodal AI. Each entry is checked against the dataset's own source before it is listed.",
    description: [
      "The catalog covers text corpora, LLM instruction and benchmark sets, speech recordings, OCR and vision-language data. As of December 2026 it lists 440 datasets: 307 text and NLP, 61 speech and 72 vision or multimodal.",
      "Every dataset has its own page with its source, license, access conditions, origin, paper link and last verification date. Paid and gated datasets are listed alongside open ones, with their conditions stated.",
      "The website can be searched and filtered by category, origin, task, license and access. The full catalog is available as JSON and CSV, and new datasets can be suggested on GitHub.",
    ],
    rationale:
      "Turkish datasets are scattered across dataset cards, university pages and shared-task archives, and lists of them often repeat outdated figures. The catalog keeps them in one place, and leaves out anything that cannot be confirmed.",
    steps: [
      { title: "Discover", text: "Candidates are collected from existing catalogs, papers and repositories." },
      { title: "Deduplicate", text: "Mirrors and duplicate uploads are merged into a single entry." },
      { title: "Verify", text: "The data is opened, its Turkish content read and its license checked at the source." },
      { title: "Publish", text: "The entry is added to the website, the README and the data files." },
    ],
    facts: [
      { label: "Datasets", value: "440 (December 2026)" },
      { label: "Coverage", value: "Text, speech, vision" },
      { label: "Formats", value: "Web, JSON, CSV" },
      { label: "Price", value: "Free" },
      { label: "Catalog license", value: "CC BY 4.0" },
      { label: "Code", value: "Open source" },
    ],
    areas: ["data-pipelines", "developer-infrastructure"],
    audience: "Researchers and developers looking for data to train, fine-tune or evaluate models in Turkish.",
    inLanguage: "en",
    links: [
      { label: "Browse the catalog", href: "https://awesome-turkish-datasets.ilyntlabs.com" },
      { label: "Source on GitHub", href: "https://github.com/ilynt/awesome-turkish-datasets" },
    ],
    notes: [{ text: "Repository and website moved to ILYNT Labs." }],
  },
];

export const products = works.filter((w) => w.kind === "product");
export const labWorks = works.filter((w) => w.kind !== "product");

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}

export function workPath(work: Work) {
  return work.kind === "product" ? `/products/${work.slug}` : `/lab/${work.slug}`;
}

export function nextWorkId() {
  return `IL-${String(works.length + 1).padStart(3, "0")}`;
}

export const statusLabel: Record<Work["status"], string> = {
  live: "Live",
  building: "In development",
  research: "Research",
};

export const kindLabel: Record<Work["kind"], string> = {
  product: "Product",
  dataset: "Dataset",
  experiment: "Experiment",
  "open-source": "Open source",
};
