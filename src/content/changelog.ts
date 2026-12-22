import { works } from "./works";

// Dated record of what shipped. Lab-wide entries live here; dated status notes
// on works (works.ts → notes with a date) are merged in automatically.
// Dates: "YYYY-MM-DD" or "YYYY-MM". Only record things that actually happened.

export type ChangelogEntry = {
  date: string;
  text: string;
  /** Slug of the related lab entry, if any. */
  work?: string;
};

const labEntries: ChangelogEntry[] = [
  {
    date: "2026-12-22",
    text: "Awesome Turkish Datasets, an open catalog of Turkish datasets, moved to Ilynt Labs with a new address at awesome-turkish-datasets.ilyntlabs.com.",
    work: "awesome-turkish-datasets",
  },
  {
    date: "2026-12-22",
    text: "Sinyra is now Radar (AI Ürün Radarı), with a new website at radar.ilyntlabs.com and its source code public on GitHub.",
    work: "radar",
  },
  { date: "2026-10-14", text: "Privacy notice published; lab entries in development accept release notifications." },
  { date: "2026-10-13", text: "Accepted into the Kiro startup program." },
  {
    date: "2026-10-07",
    text: "ilyntlabs.com launched with the lab index, the Sinyra product page and solutions for organizations.",
  },
];

export const changelog: ChangelogEntry[] = [
  ...labEntries,
  ...works.flatMap((w) =>
    (w.notes ?? []).filter((n) => n.date).map((n) => ({ date: n.date!, text: n.text, work: w.slug })),
  ),
].sort((a, b) => b.date.localeCompare(a.date));
