// Diagrams for content/blog/memex-from-feed-to-app.mdx (Building Memex, part 1).
// Drawn from the memex repo (docs/ARCHITECTURE.md) and the session log.
//   node scripts/build-log/draw.mjs memex-from-feed-to-app
import { GREEN, MUTED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "memex-from-feed-to-app",
  diagrams: {
    system: {
      alt: "Memex in three pieces that talk only through the database. On the left, GitHub Actions runs the daily job at 05:00 IST: collect from feeds and hubs, run two free local checks, fetch the page, grade it with one claude -p call on Haiku, at most 60 a day, then learn from yesterday's reading and pick each reader's 10 cards. In the middle, Supabase holds Postgres with pgvector: the article pool, and the reader's tables with row-level security. On the right, the iPhone app shows Today's 10 cards, opens each article from the publisher's own site in a WebView, and sends back only reading time and scroll depth every 30 seconds. New JavaScript reaches the phone through EAS Update.",
      draw(c) {
        c.size(720, 420).title("Memex: three pieces, one database", "the job writes cards, the app writes reading, the job learns from it next morning");
        c.box(10, 70, 230, 300, "", { tone: "neutral" });
        c.text(125, 92, "GitHub Actions, 05:00 IST", { size: 12.5, weight: 700, anchor: "middle" });
        const steps = [
          ["Collect", "feeds, hubs, archives"],
          ["Free checks", "domain gate, near-duplicates"],
          ["Fetch and grade", "claude -p, Haiku, ≤ 60 a day"],
          ["Learn", "yesterday's reading"],
          ["Pick 10", "6 fresh, 3 back-dated, 1 explore"],
        ];
        steps.forEach(([a, b], i) => {
          const y = 104 + i * 54;
          c.box(24, y, 202, 38, a, { size: 11.5, tone: i < 3 ? "plain" : "green", lines: [b], small: 10 });
          if (i) c.arrow([125, y - 16], [125, y]);
        });

        c.box(280, 110, 170, 90, "Supabase: the pool", { size: 12, tone: "amber", lines: ["articles, sources, runs", "Postgres + pgvector"] });
        c.box(280, 240, 170, 120, "Supabase: the reader", { size: 12, tone: "amber", lines: ["feed_items, reads,", "impressions, saves,", "taste_*: row-level", "security, own rows only"] });
        c.arrow([226, 227], [280, 160], { label: "admit", labelSize: 10.5 });
        c.arrow([226, 335], [280, 335], { label: "cards", labelSize: 10.5 });
        c.arrow([280, 262], [226, 279], { color: GREEN, dash: "4 3" });
        c.text(253, 392, "green dashes: reading feeds the next morning's Learn", { size: 10.5, fill: MUTED, anchor: "middle" });
        c.box(500, 200, 210, 150, "iPhone app", { size: 12.5, tone: "green", lines: ["Today: the 10 cards", "Reader: the publisher's page", "in a WebView, or Memex view", "sends time and depth every 30 s"] });
        c.arrow([450, 270], [500, 270], { label: "cards", labelSize: 10.5 });
        c.arrow([500, 320], [450, 320], { color: GREEN, label: "reading", labelSize: 10.5, labelDy: 14 });
        c.box(500, 90, 210, 54, "EAS Update", { size: 11.5, tone: "plain", lines: ["new JavaScript, no computer needed"] });
        c.arrow([605, 144], [605, 200]);
        c.box(500, 372, 210, 36, "Publishers' sites", { size: 11.5, tone: "plain" });
        c.arrow([605, 350], [605, 372], { color: MUTED, both: true });
      },
    },

    "author-fix": {
      alt: "Before and after the commit author fix. Before: git's global user.name on this PC was an email address, so all 11 commits in the new public repo carried it as author and committer name, although the setup script had already replaced the email field with GitHub's no-reply address; the script checked emails, not names. The fix: set the repo's own user.name, rewrite the names with git filter-branch locally, with file contents byte-for-byte the same, then a force-push that Claude Code's permission check blocked, so the owner ran it with --force-with-lease. After: every commit on GitHub shows the username and the no-reply address, and every push since starts with a check of all four fields.",
      draw(c) {
        c.size(720, 300).title("Commit metadata, before and after", "the script checked the email fields and missed the name fields");
        c.text(10, 74, "Before", { size: 12, weight: 700 });
        c.box(10, 84, 330, 80, "author name: an email address", { size: 12, tone: "red", lines: ["author email: no-reply ✓", "on all 11 commits, pushed to a public repo"] });
        c.text(380, 74, "After", { size: 12, weight: 700 });
        c.box(380, 84, 330, 80, "author name: the GitHub username", { size: 12, tone: "green", lines: ["author email: no-reply ✓", "contents byte-for-byte the same"] });
        c.arrow([340, 124], [380, 124], { color: GREEN });
        const steps = [
          ["1  repo-local user.name", "set once, in this repo only"],
          ["2  git filter-branch", "rewrite names on every commit"],
          ["3  push --force-with-lease", "blocked for Claude; run by the owner"],
        ];
        steps.forEach(([a, b], i) => c.box(10 + i * 237, 190, 225, 54, a, { size: 11.5, tone: i === 2 ? "amber" : "plain", lines: [b], mono: false }));
        c.para(10, 272, "Since then every push starts with git log --format='%an %cn %ae %ce', which prints all four fields.", { width: 700, size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
