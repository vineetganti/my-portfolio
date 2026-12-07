// Diagrams for content/blog/ios-i-am-poor.mdx (App Development, a standalone iOS post).
// Drawn from the frames in I Am Poor/Base.lproj/Main.storyboard; the app was not run.
//   node scripts/build-log/draw.mjs ios-i-am-poor
import { MUTED, RED } from "../../../db-lab/canvas.mjs";

const S = 0.3; // points to pixels in the drawing

/** One screen of w × h points at (x, y), with the storyboard's two views at their fixed frames. */
function screen(c, x, y, w, h, { cut = false } = {}) {
  c.rect(x, y, w * S, h * S, { tone: "plain", rx: 12 });
  c.line([x + (w * S) / 2, y + 6], [x + (w * S) / 2, y + h * S - 6], { color: MUTED, dash: "3 3" });
  // The label: x 107, y 266, 178 × 47 points
  c.rect(x + 107 * S, y + 266 * S, 178 * S, 47 * S, { tone: "green", rx: 3 });
  c.text(x + (107 + 89) * S, y + 266 * S + 10.5, "I Am Poor", { size: 9, weight: 700, anchor: "middle" });
  // The image view: x 76, y 362, 240 × 128 points
  const top = y + 362 * S;
  const bottom = y + h * S;
  if (cut) {
    c.rect(x + 76 * S, top, 240 * S, bottom - top, { tone: "neutral", rx: 3 });
    c.rect(x + 76 * S, bottom, 240 * S, (362 + 128 - h) * S, { tone: "red", rx: 3, dash: "4 3", opacity: 0.6 });
  } else {
    c.rect(x + 76 * S, top, 240 * S, 128 * S, { tone: "neutral", rx: 3 });
    c.text(x + (76 + 120) * S, top + 64 * S + 3.5, "coal", { size: 9, weight: 700, anchor: "middle" });
  }
}

const post = {
  slug: "ios-i-am-poor",
  diagrams: {
    layout: {
      alt: "Where the storyboard's two views end up on three screens, drawn to scale from their fixed frames; the app was not run. On the 393 by 852 point screen the storyboard was laid out for, the I Am Poor label (178 by 47 points, 107 points from the left and 266 from the top) and the coal image view (240 by 128 points, 76 from the left and 362 from the top) are both centred. On an iPad held upright, 820 by 1180 points, they keep the same distance from the top-left corner, so they sit in the top-left quarter, far from the centre line. With the phone turned sideways, 852 by 393 points, the label still fits, but the image view starts 362 points down on a screen 393 points tall, so only its top 31 points are on screen.",
      draw(c) {
        c.size(720, 500).title("The same two frames on three screens", "drawn to scale from Main.storyboard, not run");
        const y = 70;
        screen(c, 20, y, 393, 852);
        screen(c, 168, y, 820, 1180);
        screen(c, 444, y, 852, 393, { cut: true });
        c.text(20 + (393 * S) / 2, y + 852 * S + 20, "393 × 852, as laid out", { size: 11, weight: 700, anchor: "middle" });
        c.text(20 + (393 * S) / 2, y + 852 * S + 36, "both centred", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(168 + (820 * S) / 2, y + 1180 * S + 20, "an iPad upright, 820 × 1180", { size: 11, weight: 700, anchor: "middle" });
        c.text(168 + (820 * S) / 2, y + 1180 * S + 36, "same corner, far from the centre", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(444 + (852 * S) / 2, y + 490 * S + 20, "the phone sideways, 852 × 393", { size: 11, weight: 700, anchor: "middle" });
        c.text(444 + (852 * S) / 2, y + 490 * S + 36, "only the top 31 points of the image", { size: 11, fill: RED, anchor: "middle" });
        c.para(444, 320, "Neither view has a constraint. Each keeps its distance from the top-left corner and its size, so the pair is centred only on a screen 393 points wide. The dashed line is each screen's centre.", { width: 256, size: 11 });
      },
    },
  },
};

export default post;
