// Diagrams for content/blog/memex-learning-from-reading.mdx (Building Memex, part 3).
// Drawn from the memex repo (docs/HOW-IT-LEARNS.md, rank/*.py) and the measurement runs in the session log.
//   node scripts/build-log/draw.mjs memex-learning-from-reading
import { GREEN, MUTED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "memex-learning-from-reading",
  diagrams: {
    loop: {
      alt: "The learning loop, once a day. The app records reads (active time and furthest depth), impressions, saves and clears. Each morning the job scores every card shown since taste_reset_at: completion c is the smaller of the time share and the depth, and the score runs from minus 0.5 for closing within 10 seconds to 1.0 for reading to the end. From those scores it rebuilds the taste profile from scratch: up to 5 interest points, a focus point from the last 3 days, an avoid point, up to 3 saved points, and Beta counters per topic, domain, source, category, length and age. Then it picks the next 10 cards: 6 fresh, 3 back-dated and 1 explore, each with a reason for Why this. Reset and Restore only move taste_reset_at.",
      draw(c) {
        c.size(720, 380).title("The loop: reading in the evening, picks in the morning", "rebuilt from scratch every morning from signals since taste_reset_at");
        const a = c.box(10, 90, 200, 96, "The app records", { size: 12.5, tone: "green", lines: ["reads: active time, depth", "impressions, saves, clears"] });
        const b = c.box(260, 90, 200, 96, "Score each card", { size: 12.5, tone: "plain", lines: ["c = min(time share, depth)", "−0.5 bounce … +1.0 finished"] });
        const d = c.box(510, 90, 200, 96, "Rebuild the profile", { size: 12.5, tone: "amber", lines: ["interest, focus, avoid,", "saved points; Beta counters"] });
        const e = c.box(510, 240, 200, 96, "Pick tomorrow's 10", { size: 12.5, tone: "plain", lines: ["6 fresh · 3 back-dated", "1 explore · Why this?"] });
        const f = c.box(260, 240, 200, 96, "Today's cards", { size: 12.5, tone: "green", lines: ["feed_items, feed_notes", "never the same article twice"] });
        c.arrow(a.right, b.left);
        c.arrow(b.right, d.left);
        c.arrow(d.bottom, e.top);
        c.arrow(e.left, f.right);
        c.route([[260, 288], [110, 288], [110, 186]], { color: GREEN });
        c.box(10, 312, 200, 54, "Reset / Restore", { size: 12, tone: "neutral", lines: ["move taste_reset_at only"] });
        c.text(120, 276, "the next day's reading", { size: 10.5, fill: MUTED, anchor: "middle" });
      },
    },

    saturation: {
      alt: "Why the first saved-memory tests failed, before and after. Before: a test pool of 6 topics with tight clusters. With or without saves the day already held about one fresh card per topic, so the saved topic got 1.00 of 6 fresh cards at weight 0, 0.10 and 0.15 and 1.18 at 0.20: the measurement could not see the weight. After: a pool of 24 topics with looser clusters, closer to the real pool's spread. The share of days the saved topic got a fresh card rose from 22 percent at weight 0 to 60, 77 and 87 percent at 0.10, 0.15 and 0.20 with saves alone, and from 5 to 13, 25 and 30 percent beside active reading on another topic, where that topic kept about 1.5 to 1.65 cards a day. 0.15 was chosen.",
      draw(c) {
        c.size(720, 330).title("Measuring the saved weight: the pool mattered", "same picker, same weights, two test pools");
        c.box(10, 70, 330, 200, "6 topics, tight clusters", { size: 12.5, tone: "red", lines: [
          "saved topic's fresh cards (of 6), saves only:",
          "w 0 → 1.00 · 0.10 → 1.00 · 0.15 → 1.02 · 0.20 → 1.18",
          "",
          "every topic already had about one card:",
          "the test could not see the weight",
        ] });
        c.box(380, 70, 330, 200, "24 topics, looser clusters", { size: 12.5, tone: "green", lines: [
          "days the saved topic got a fresh card:",
          "saves only: 22% → 60% → 77% → 87%",
          "beside reading: 5% → 13% → 25% → 30%",
          "(at w = 0, 0.10, 0.15 and 0.20)",
          "the read topic kept ~1.5–1.65 cards a day",
        ] });
        c.arrow([340, 170], [380, 170], { color: GREEN });
        c.para(10, 296, "Chosen: 0.15. At 0.10 saves barely registered beside reading; at 0.20 they began taking cards from the topic being read.", { width: 700, size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
