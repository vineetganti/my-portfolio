// Diagrams for content/blog/android-lottery.mdx (App Development, Android series part 2).
// They replace the Mermaid charts in the LotteryNumGenerator readme, which this site does not render.
//   node scripts/build-log/draw.mjs android-lottery
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-lottery",
  diagrams: {
    "two-intents": {
      alt: "The app's two intents. MainActivity starts SecondActivity with an explicit Intent that names the class and carries one extra, username. SecondActivity draws six numbers and, when Share is tapped, sends an implicit Intent: action SEND with type text/plain. Android looks for apps whose filters accept that action and type, and the user picks one, such as Gmail, Messages or Quick Share. Without setType there is no type, no app matches, and startActivity throws ActivityNotFoundException, which closed the app on the emulator.",
      draw(c) {
        c.size(720, 320).title("One intent names a screen, the other names a job");
        const main = c.box(20, 70, 140, 64, "MainActivity", { lines: ["name field,", "Generate button"] });
        const second = c.box(290, 70, 140, 64, "SecondActivity", { lines: ["draws six numbers,", "Share button"] });
        const os = c.box(560, 70, 140, 64, "Android", { tone: "cream", lines: ["finds apps that", "accept text/plain"] });
        const app = c.box(560, 196, 140, 58, "the app you pick", { tone: "green", lines: ["Gmail, Messages,", "Quick Share ..."] });
        c.arrow(main.right, second.left, { label: "explicit Intent", labelDy: -8 });
        c.text(225, 124, '"username" = "Sam"', { size: 10.5, fill: MUTED, anchor: "middle", mono: true });
        c.arrow(second.right, os.left, { label: "ACTION_SEND", labelDy: -8 });
        c.text(495, 124, "type text/plain", { size: 10.5, fill: MUTED, anchor: "middle", mono: true });
        c.arrow(os.bottom, app.top);
        const crash = c.box(250, 196, 220, 58, "no setType()", { tone: "red", lines: ["no app matches:", "ActivityNotFoundException"] });
        c.arrow(second.bottom, crash.top, { color: RED, dash: "5 4" });
        c.para(20, 286, "Explicit: you name the class, so only your own screen can answer. Implicit: you name an action and a type, and Android finds every app that accepts them.", { width: 680, size: 11 });
        c.flow("MainActivity", "SecondActivity", "explicit Intent", "request")
          .flow("SecondActivity", "Android", "ACTION_SEND", "request")
          .flow("Android", "the app you pick", undefined, "request");
      },
    },

    "draw-odds": {
      alt: "Two ways to draw six numbers. Before: List(6) filled with (0..42).random() picks six times from 43 values, 0 to 42, and each pick can repeat an earlier one, as in the emulator draw 38 21 38 34 36 26. The chance of at least one repeat is about 30.6 percent; on the emulator 15 of 41 draws had a repeat and 6 contained a 0. After: (1..42).shuffled().take(6).sorted() shuffles the 42 numbers and keeps the first six, so a repeat is impossible; the emulator showed 8 10 17 29 30 40, and 0 of 40 draws had a repeat or a 0.",
      draw(c) {
        c.size(720, 300).title("Picking six times is not the same as picking six");
        const panel = (x0, heading, color, code, balls, bad, lines) => {
          c.text(x0, 80, heading, { size: 12.5, weight: 700, fill: color });
          c.text(x0, 104, code, { size: 11, mono: true });
          balls.forEach((n, i) => {
            const x = x0 + 26 + i * 52;
            c.circle(x, 148, 21, { tone: bad.includes(i) ? "red" : color === RED ? "raised" : "green" });
            c.text(x, 153, String(n), { size: 13, weight: 700, anchor: "middle" });
          });
          lines.forEach(([t, opts], i) => c.text(x0, 204 + i * 24, t, { size: 11.5, fill: MUTED, ...opts }));
        };
        panel(20, "Before: six picks from 0 to 42", RED, "List(6) { (0..42).random() }", [38, 21, 38, 34, 36, 26], [0, 2],
          [["Each pick ignores the others, so a number can come back."], ["P(repeat) = 1 − 43·42·41·40·39·38 / 43⁶ ≈ 30.6%", { mono: true, size: 10.5, fill: undefined }], ["Emulator: 15 of 41 draws had a repeat, 6 had a 0.", { fill: RED, weight: 700 }]]);
        panel(380, "After: shuffle 1 to 42, keep six", GREEN, "(1..42).shuffled().take(6).sorted()", [8, 10, 17, 29, 30, 40], [],
          [["Shuffling moves numbers but never copies one,"], ["so the first six are always different."], ["Emulator: 0 of 40 draws had a repeat or a 0.", { fill: GREEN, weight: 700 }]]);
      },
    },

    "saved-state": {
      alt: "What rotation does to the draw. Before the fix: rotating destroys SecondActivity and creates a new one, whose onCreate calls generateRandomNumbers(6) again, so the numbers change; on the emulator 38 21 38 34 36 26 became 31 32 32 27 19 22 and then 22 30 42 13 19 18. After the fix: the old activity's onSaveInstanceState puts the numbers in a Bundle under the key numbers, and the new onCreate reads them back instead of drawing again, so 8 10 17 29 30 40 stayed the same in landscape and back.",
      draw(c) {
        c.size(720, 330).title("Rotation runs onCreate again; a Bundle carries the draw across");
        c.text(20, 80, "Before: each rotation is a new draw", { size: 12.5, weight: 700, fill: RED });
        const a1 = c.box(20, 92, 170, 54, "old SecondActivity", { tone: "neutral", lines: ["38 21 38 34 36 26"] });
        const b1 = c.box(275, 92, 170, 54, "new SecondActivity", { lines: ["onCreate() runs again"] });
        const c1 = c.box(530, 92, 170, 54, "generateRandomNumbers(6)", { tone: "red", size: 11.5, lines: ["31 32 32 27 19 22"] });
        c.arrow(a1.right, b1.left, { label: "rotate" });
        c.arrow(b1.right, c1.left, { color: RED });
        c.text(20, 196, "After: the old screen saves the draw, the new one reads it", { size: 12.5, weight: 700, fill: GREEN });
        const a2 = c.box(20, 208, 170, 54, "onSaveInstanceState()", { tone: "neutral", size: 11.5, lines: ["8 10 17 29 30 40"] });
        const b2 = c.box(275, 208, 170, 54, "Bundle", { tone: "cream", mono: true, lines: ['"numbers" = "8 10 ..."'] });
        const c2 = c.box(530, 208, 170, 54, "onCreate(savedState)", { tone: "green", size: 11.5, lines: ["8 10 17 29 30 40"] });
        c.arrow(a2.right, b2.left, { label: "saves" });
        c.arrow(b2.right, c2.left, { color: GREEN, label: "reads" });
        c.para(20, 296, "A saved-state Bundle is meant for small values like this string; it also survives Android killing the app in the background, which a ViewModel does not.", { width: 680, size: 11 });
      },
    },
  },
};

export default post;
