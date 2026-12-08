// Diagrams for content/blog/memex-pool-and-daily-job.mdx (Building Memex, part 2).
// Drawn from the memex repo (pipeline/README.md, evals/README.md) and the runs table.
//   node scripts/build-log/draw.mjs memex-pool-and-daily-job
import { GREEN, MUTED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "memex-pool-and-daily-job",
  diagrams: {
    "daily-run": {
      alt: "One morning run, cheapest step first. Collect: about 125 seed sources, four hubs (Hacker News, Lobsters, Hugging Face papers, arXiv), two adapters (NITI PDFs and EDGAR filings), older posts from every feed and discovered feeds. Free checks on a local embedding model: the domain gate drops headlines closer to an outside subject than to any topic, and the near-duplicate check drops titles 0.92 alike to one in the pool; both cost no fetch and no Claude call. Fetch: robots.txt respected, paywalls skipped, a 403 or 429 means skip, never retry harder. Grade: one claude -p call per article on Haiku, at most 60 a day, 45 fresh and 15 back-dated (10 of those for the old pipeline's ungraded articles), shared in turns between the feeds. Store: admitted or rejected, with the reason, so nothing is graded twice. The first green run on GitHub Actions made 60 calls and admitted 38 articles in 470 seconds.",
      draw(c) {
        c.size(720, 360).title("One morning run, cheapest step first", "what a step stops never reaches the steps to its right");
        const cols = [
          ["Collect", ["~125 seed sources", "4 hubs, 2 adapters", "archives, discovery"], "plain"],
          ["Free checks", ["local bge-small", "domain gate", "near-dupes ≥ 0.92"], "green"],
          ["Fetch", ["robots.txt respected", "paywalls skipped", "403 / 429 = skip"], "plain"],
          ["Grade", ["claude -p, Haiku", "≤ 60 calls: 45 fresh,", "15 back-dated, in turns"], "amber"],
          ["Store", ["admitted, or rejected", "with the reason:", "never graded twice"], "plain"],
        ];
        cols.forEach(([name, lines, tone], i) => {
          const x = 10 + i * 143;
          c.box(x, 80, 128, 110, name, { size: 12.5, tone, lines, small: 10 });
          if (i) c.arrow([x - 15, 135], [x, 135]);
        });
        c.text(10, 222, "Cost per item", { size: 11.5, weight: 700 });
        ["one request per feed", "free, on the CPU", "one page", "one Claude call", "one row"].forEach((t, i) =>
          c.text(74 + i * 143, 244, t, { size: 10.5, fill: MUTED, anchor: "middle" }));
        c.rect(10, 266, 700, 70, { tone: "neutral" });
        c.text(24, 290, "Run 4 on GitHub Actions, 8 December 2026 (from the runs table)", { size: 11.5, weight: 700 });
        c.text(24, 314, "calls: fresh 45 · old pipeline 10 · back-dated 5   →   38 admitted · 0 model errors · 470 s", { size: 11.5, mono: true });
      },
    },

    "first-runs": {
      alt: "The first four runs, from the runs table and the Actions logs. Run 1, on the PC: 60 calls, 37 admitted, 386 seconds, only EDGAR failed, as expected without a contact address. Run 2, the first on GitHub Actions: 59 grading calls all failed and nothing was admitted; the log showed only the start of claude -p's JSON, and the reason at its end was 401 OAuth access token is invalid. The fix made errors carry Claude Code's own message and stop grading on 401, 403 or 429. Run 3 stopped in psycopg with invalid connection option DATABASE_URL, because the secret held the whole .env line, and the token had a line break: GitHub masks each line of a secret separately, so the env listing showed the masked token followed by an extra line. The fix trims and checks both secrets before use. Run 4 was green: 60 calls, 38 admitted, 470 seconds.",
      draw(c) {
        c.size(720, 400).title("The first four runs", "each failure became a check in the job");
        const rows = [
          ["1 · PC", "60 calls, 37 admitted, 386 s", "only EDGAR failed (no contact set)", "green", "—"],
          ["2 · Actions", "59 calls, 0 admitted", "every call: 401 OAuth access token is invalid", "red", "errors carry the reason; 401/403/429 stop grading"],
          ["3 · Actions", "no row written", "invalid connection option \"DATABASE_URL\"; token with a line break", "red", "trim and check both secrets first"],
          ["4 · Actions", "60 calls, 38 admitted, 470 s", "0 model errors", "green", "—"],
        ];
        c.text(10, 72, "Run", { size: 11, fill: MUTED });
        c.text(120, 72, "What happened", { size: 11, fill: MUTED });
        c.text(470, 72, "What changed after it", { size: 11, fill: MUTED });
        rows.forEach(([run, a, b, tone, fix], i) => {
          const y = 82 + i * 76;
          c.box(10, y, 96, 62, run, { size: 12, tone: "neutral" });
          c.box(120, y, 330, 62, a, { size: 12, tone, lines: [b], small: 10.5 });
          if (fix !== "—") {
            c.box(470, y, 240, 62, fix, { size: 11, tone: "plain" });
            c.arrow([450, y + 31], [470, y + 31], { color: GREEN });
          }
        });
      },
    },
  },
};

export default post;
