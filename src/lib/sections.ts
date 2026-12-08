/**
 * The blog's shelves (sections) and reading lists (series).
 *
 * A post sets `section` (required in practice) and optionally `series` plus
 * `seriesOrder` in its frontmatter. To add a new area of writing, add one entry
 * here: no routes or components need to change. Add a section only once three or
 * more posts need it; until then a post can live in the catch-all "essays".
 */
export interface Section {
  slug: string;
  title: string;
  description: string;
}

export interface Series {
  slug: string;
  title: string;
  description: string;
  /**
   * Planned number of parts, for a series published before all its parts are written. Posts then show
   * their `seriesOrder` as the part number ("Part 6 of 11") rather than their place among the posts so far.
   */
  parts?: number;
}

export const SECTIONS: Section[] = [
  {
    slug: "ai-llms",
    title: "AI & LLMs",
    description:
      "How language models work, run and get used: architectures, inference engines and agents.",
  },
  {
    slug: "systems",
    title: "Systems & Engineering",
    description:
      "Learning core engineering by building things from first principles: shells, distributed systems and more.",
  },
  {
    slug: "data-engineering",
    title: "Data Engineering",
    description:
      "The SQL and pipeline patterns behind warehouses and lakehouses: modeling, loading, history, change data and data quality.",
  },
  {
    slug: "app-development",
    title: "App Development",
    description:
      "Learning to build mobile apps one small app at a time, which I started on Udemy: Android in Java and Kotlin, a first iOS screen, ultxt, a private messenger in progress, and Memex, my own reading app for iPhone.",
  },
  {
    slug: "build-logs",
    title: "Build Logs",
    description:
      "Projects written up as they are built: the plan, the decisions and what went wrong.",
  },
  {
    slug: "essays",
    title: "Essays & Ideas",
    description:
      "Opinions, design thinking and notes on learning and writing that don't fit a technical series.",
  },
];

/** Where a post lands when its `section` is missing or misspelled. */
export const DEFAULT_SECTION = "essays";

export const SERIES: Series[] = [
  {
    slug: "llm-architectures",
    title: "LLM Architectures",
    description:
      "Learning LLM internals from Python to vLLM, following Mentiforce's roadmap and ending in a queue-scheduler project.",
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI",
    description:
      "Building agents with Strands, LangChain and LangGraph: tools, retrieval, memory, multi-agent patterns, MCP and A2A, production, observability, evaluation and guardrails, and three projects: a trip planner, an inventory assistant and an agent that fixes code.",
  },
  {
    slug: "database-engineering",
    title: "Database Engineering",
    description:
      "How databases really work, following Hussein Nasser's course: transactions, storage, indexes, B+Trees, scaling and engine internals, with live Postgres in every post.",
  },
  {
    slug: "de-sql",
    title: "Data Engineering SQL",
    description:
      "A practice bank for the SQL data engineering runs on, from DDL to whole pipelines, with every answer run on real sample data.",
  },
  {
    slug: "android-apps",
    title: "Android, one app at a time",
    description:
      "Eleven small Android apps in learning order, each adding one idea: screens, intents, lists, data binding, Room and MVVM, Retrofit, Paging 3 and Hilt, and Firebase. Built while following Abbass Masri's Android course (Master Coding) on Udemy, where I started learning, and run again on an emulator for these posts.",
    parts: 11,
  },
  {
    slug: "building-ultxt",
    title: "Building ultxt",
    description:
      "ultxt is a private messenger I'm building, where a PIN made from a key on your phone takes the place of a phone number. The repo is a 2,330-line build guide and the first files of the app. This series builds what the guide gives, runs it on an Android emulator and fixes what breaks.",
  },
  {
    slug: "building-memex",
    title: "Building Memex",
    description:
      "Memex is my personal iPhone app that picks 10 articles a day and learns only from how I read them: active time and scroll depth, no ratings and no source lists. Built with Claude Code in a public repo: a pipeline on GitHub Actions that grades articles with Claude on my subscription, Postgres on Supabase, and an Expo app handed over to Xcode.",
  },
  {
    slug: "building-this-site",
    title: "Building this site",
    description:
      "How this site is built, one part per feature: the architecture, sections and series, audio, nuggets and feeds, moving diagrams, generated content, live Postgres, and the Memex.",
  },
  {
    slug: "mit-distributed-systems",
    title: "MIT Distributed Systems",
    description:
      "Notes and working examples from MIT's distributed systems course.",
  },
];

export function getSection(slug: string): Section | undefined {
  return SECTIONS.find((s) => s.slug === slug);
}

export function getSeries(slug: string): Series | undefined {
  return SERIES.find((s) => s.slug === slug);
}

/** "9 posts", or "2 of 11 parts" while a series with planned `parts` is still being written. */
export function seriesCountLabel(info: Series, written: number): string {
  if (info.parts && info.parts > written) return `${written} of ${info.parts} parts`;
  return `${written} ${written === 1 ? "post" : "posts"}`;
}

/** Series metadata, falling back to a title made from the slug if it isn't listed. */
export function getSeriesInfo(slug: string): Series {
  return (
    getSeries(slug) ?? {
      slug,
      title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      description: "",
    }
  );
}
