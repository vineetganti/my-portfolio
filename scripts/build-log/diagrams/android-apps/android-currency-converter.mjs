// Diagrams for content/blog/android-currency-converter.mdx (App Development, Android series part 1).
// They replace the Mermaid charts in the CurrencyConverter readme, which this site does not render.
//   node scripts/build-log/draw.mjs android-currency-converter
import { AMBER, GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-currency-converter",
  diagrams: {
    "tap-to-result": {
      alt: "What happens between typing and the result. The keyboard offers digits plus a dot, a comma and a minus sign. The EditText's inputType number keeps digits only. Tapping Convert reads the text, toDouble turns the string 10 into the number 10.0, makeConversion multiplies by 0.95, and the result TextView shows 9.5 Euros. Two places break: the dot is silently dropped, so 10.50 becomes 1050 and the app shows 997.5 Euros; and an empty field makes toDouble throw NumberFormatException, which closes the app.",
      draw(c) {
        c.size(720, 330).title("From a tap to a result, and the two places it breaks");
        const names = [
          ["keyboard", ["Gboard shows", "0-9 . , -"]],
          ["EditText", ['inputType="number"', "keeps digits only"]],
          ["toDouble()", ['"10" -> 10.0']],
          ["× 0.95", ["makeConversion()"]],
          ["resultText", ['"9.5 Euros"']],
        ];
        const boxes = names.map(([n, lines], i) => c.box(20 + i * 136, 118, 116, 58, n, { tone: i === 4 ? "green" : "raised", lines }));
        const tap = c.box(292, 58, 116, 34, "tap Convert", { tone: "amber", size: 12 });
        c.arrow(tap.bottom, [tap.cx, 116]);
        for (let i = 0; i < boxes.length - 1; i++) c.arrow(boxes[i].right, boxes[i + 1].left);
        const dot = c.box(20, 228, 250, 62, "the dot is dropped", { tone: "red", lines: ["10.50 is stored as 1050,", "shown as 997.5 Euros"] });
        const empty = c.box(300, 228, 260, 62, "empty field", { tone: "red", lines: ["toDouble() throws NumberFormatException", "and the app closes"] });
        c.arrow(boxes[1].bottom, [dot.cx + 30, 226], { color: RED, dash: "5 4" });
        c.arrow(boxes[2].bottom, [empty.cx - 40, 226], { color: RED, dash: "5 4" });
        c.para(590, 244, "Both found on the emulator; the fix is numberDecimal plus toDoubleOrNull().", { width: 120, size: 10.5, fill: MUTED });
        c.flow("keyboard", "EditText", undefined, "data")
          .flow("tap Convert", "toDouble()", undefined, "request")
          .flow("EditText", "toDouble()", undefined, "data")
          .flow("toDouble()", "× 0.95", undefined, "data")
          .flow("× 0.95", "resultText", undefined, "data");
      },
    },

    "fixed-margins": {
      alt: "The layout's constraint chain and why landscape breaks it. From the top of the screen: 25 dp to the title, 136 dp to the input field, 80 dp to the button. From the bottom: 124 dp to the result. The margins alone add up to 365 dp. A Pixel 4a in portrait is about 851 dp tall, so there is room. In landscape it is about 393 dp tall, which leaves 28 dp for four views, so the result text lands on top of the input field.",
      draw(c) {
        c.size(720, 356).title("Fixed margins fit a tall screen, not a wide one", "dp = px / (dpi / 160); a Pixel 4a is 1080 x 2340 px at 440 dpi");
        const x = 40;
        const w = 220;
        c.text(x, 76, "parent top", { size: 11, fill: MUTED });
        const title = c.box(x, 104, w, 30, "title", { tone: "raised", size: 12 });
        const field = c.box(x, 168, w, 30, "input field", { tone: "raised", size: 12 });
        const button = c.box(x, 224, w, 30, "Convert button", { tone: "raised", size: 12 });
        const result = c.box(x, 266, w, 30, "result text", { tone: "green", size: 12 });
        c.text(x, 330, "parent bottom", { size: 11, fill: MUTED });
        c.arrow([x + w + 14, 80], [x + w + 14, title.y], { label: "25 dp", labelDx: 26, labelDy: 4, color: AMBER });
        c.arrow([x + w + 14, title.y + 30], [x + w + 14, field.y], { label: "136 dp", labelDx: 28, labelDy: 4, color: AMBER });
        c.arrow([x + w + 14, field.y + 30], [x + w + 14, button.y], { label: "80 dp", labelDx: 26, labelDy: 4, color: AMBER });
        c.arrow([x + w + 14, 318], [x + w + 14, result.y + 30], { label: "124 dp", labelDx: 28, labelDy: 4, color: AMBER });

        // Two screen heights at the same scale (0.3 px per dp), bottoms aligned.
        const base = 318;
        const s = 0.3;
        const bars = [
          ["portrait", 851, 400],
          ["landscape", 393, 560],
        ];
        for (const [name, dp, bx] of bars) {
          const h = Math.round(dp * s);
          c.rect(bx, base - h, 110, h, { tone: "plain", rx: 6 });
          const m = Math.round(365 * s);
          c.rect(bx + 6, base - m, 98, m - 6, { tone: dp < 400 ? "red" : "amber", rx: 4 });
          c.text(bx + 55, base - h - 10, `${name}: ${dp} dp`, { size: 11.5, weight: 700, anchor: "middle" });
          c.text(bx + 55, base - m / 2 + 4, "365 dp of margins", { size: 10, anchor: "middle", fill: dp < 400 ? RED : AMBER, weight: 700 });
        }
        c.para(400, 344, "Landscape leaves 28 dp for four views.", { width: 300, size: 11, fill: RED, weight: 700 });
      },
    },

    rotation: {
      alt: "Rotating the phone destroys MainActivity and creates a new one: onPause, onStop and onDestroy run, then onCreate, onStart and onResume. On the emulator, the text typed into the EditText came back, because an EditText always saves its text. The result TextView came back as 0 Euros, because a TextView does not save its text unless freezesText is set. The lateinit view fields belong to the old object and are found again in the new onCreate.",
      draw(c) {
        c.size(720, 300).title("Rotation builds a new MainActivity");
        const steps = ["onPause", "onStop", "onDestroy", "onCreate", "onStart", "onResume"];
        steps.forEach((n, i) => {
          const b = c.box(20 + i * 114, 64, 100, 40, n, { tone: i < 3 ? "neutral" : "cream", size: 12, mono: true });
          if (i) c.arrow([b.x - 14, b.cy], [b.x, b.cy]);
        });
        c.text(170, 124, "old object goes away", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(512, 124, "a new object, a new onCreate()", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(20, 160, "What the emulator showed after a rotation:", { size: 12.5, weight: 700 });
        c.box(20, 172, 216, 76, "EditText: kept", { tone: "green", lines: ['still "10"', "an EditText always", "saves its text"] });
        c.box(252, 172, 216, 76, "result: reset", { tone: "red", lines: ['back to "0 Euros"', "a TextView saves text", "only with freezesText"] });
        c.box(484, 172, 216, 76, "lateinit fields", { tone: "raised", lines: ["found again by", "findViewById in the", "new onCreate()"] });
        c.para(20, 274, "A ViewModel would keep the result: it outlives the activity during a rotation.", { width: 680, fill: MUTED });
        void GREEN;
      },
    },
  },
};

export default post;
