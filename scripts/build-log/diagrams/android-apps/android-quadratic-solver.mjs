// Diagrams for content/blog/android-quadratic-solver.mdx (App Development, Android series part 5).
// The QuadraticEquationSolver readme has no diagrams; these are drawn from the code and the emulator run.
//   node scripts/build-log/draw.mjs android-quadratic-solver
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-quadratic-solver",
  diagrams: {
    binding: {
      alt: "How data binding connects the screen to MyEquation. The three EditTexts use two-way binding: typing calls setA, setB and setC, and when the binding runs it writes getA, getB and getC back into the boxes. The Solve button calls solveEquation through a method reference. Before the fix, solveEquation wrote the answer with binding.textView.setText, so the model held a reference to the screen's views. After the fix, solveEquation calls setResult, which calls notifyPropertyChanged(BR.result), and the TextView, bound with @{myequation.result}, redraws itself.",
      draw(c) {
        c.size(720, 340).title("Two-way into the model, one-way back out");
        const boxes = c.box(20, 70, 130, 70, "EditText × 3", { lines: ['@={myequation.a}', "and .b, .c"], mono: false });
        const model = c.box(250, 70, 150, 70, "MyEquation", { tone: "cream", lines: ["a, b, c: String", "result: String"] });
        const button = c.box(20, 190, 150, 58, "Solve! button", { lines: ["@{myequation::", "solveEquation}"] });
        const text = c.box(570, 70, 130, 70, "TextView", { tone: "green", lines: ["@{myequation.result}"] });
        c.arrow([boxes.x + boxes.w, boxes.y + 24], [model.x, model.y + 24], { label: "setA()" });
        c.arrow([model.x, model.y + 50], [boxes.x + boxes.w, boxes.y + 50], { label: "getA()", labelDy: 16 });
        c.arrow(button.right, [model.x + 40, model.y + model.h], { label: "click" });
        c.arrow(model.right, text.left, { color: GREEN, label: "notifyPropertyChanged" });
        c.text(485, 124, "(BR.result)", { size: 11, mono: true, fill: GREEN, anchor: "middle" });
        c.para(250, 200, "Before the fix: solveEquation() called binding.textView.setText(...), so the model kept a reference to the screen.", { width: 230, size: 11, fill: RED });
        c.para(510, 200, "After: it calls setResult(), and the TextView reads the new value through its binding.", { width: 190, size: 11, fill: GREEN });
        c.para(20, 300, "Typing calls setA(); each time the binding runs it writes getA() back into the box. The setters never call notifyPropertyChanged, so a value set in code doesn't show in the boxes until the whole model is bound again.", { width: 680, size: 11, fill: MUTED });
        c.flow("EditText × 3", "MyEquation", "setA()", "data")
          .flow("Solve! button", "MyEquation", "click", "request")
          .flow("MyEquation", "TextView", "notifyPropertyChanged", "data");
      },
    },

    "three-wrong-answers": {
      alt: "Three inputs where the original code gave a wrong answer. 4, 4, 1: the discriminant is 0 and the code computes -b / (2 * a) with ints, -4 / 8, which Java rounds toward zero, so it shows x1 = x2 = 0.0 instead of -0.5. 0, 2, 1: a is 0, the discriminant is 4, and the code divides by 2 * a = 0 as a double, giving NaN and -Infinity; with 0, 0, 0 the same division is done with ints and the app crashes with ArithmeticException: divide by zero. 1, 50000, 100: b * b is 2,500,000,000, more than an int holds, so it wraps to a negative number, the discriminant looks negative, and the app says No real roots although the roots are about -0.002 and -49999.998.",
      draw(c) {
        c.size(720, 340).title("Three answers that whole-number math got wrong");
        const row = (y, input, why, shown, right) => {
          c.box(20, y, 130, 64, input, { tone: "neutral", mono: true, size: 12.5 });
          c.box(162, y, 240, 64, why.title, { lines: why.lines, size: 11.5 });
          c.box(414, y, 140, 64, "shown", { tone: "red", lines: shown, size: 11.5 });
          c.box(566, y, 134, 64, "should be", { tone: "green", lines: right, size: 11.5 });
        };
        row(66, "4, 4, 1", { title: "D = 0: -b / (2 * a)", lines: ["-4 / 8 with ints", "rounds toward 0"] }, ["x1 = x2 = 0.0"], ["-0.5"]);
        row(146, "0, 2, 1", { title: "a = 0: divide by 2 * a = 0", lines: ["as a double: NaN, -Infinity", "as an int (0, 0, 0): crash"] }, ["x1 = NaN", "x2 = -Infinity"], ["not a quadratic"]);
        row(226, "1, 50000, 100", { title: "b * b as an int", lines: ["2,500,000,000 > 2,147,483,647", "wraps to a negative D"] }, ["No real roots"], ["-0.002 and", "-49999.998"]);
        c.para(20, 314, "The fix reads all three boxes as doubles and refuses a = 0, so none of these steps is done in whole numbers.", { width: 680, size: 11, fill: GREEN, weight: 700 });
      },
    },

    rotation: {
      alt: "Why rotating the original app emptied the boxes. Rotation destroys the activity and creates a new one. Android puts the old text, 1, -3 and 2, back into the EditTexts. The new onCreate made a new MyEquation whose a, b and c are null, and when the binding ran it wrote those nulls into the boxes, so they showed the hints Enter a, Enter b and Enter c, and tapping Solve crashed with NumberFormatException: s == null. After the fix, onSaveInstanceState stores a, b, c and the result in the Bundle, and onCreate puts them into the new MyEquation before binding it, so the binding writes the same values back.",
      draw(c) {
        c.size(720, 330).title("Rotation: the binding has the last word");
        c.text(20, 80, "Before: the new model is empty", { size: 12.5, weight: 700, fill: RED });
        const a1 = c.box(20, 92, 160, 58, "new MainActivity", { tone: "neutral", lines: ["new MyEquation()", "a, b, c = null"] });
        const b1 = c.box(275, 92, 170, 58, "views restored", { lines: ['boxes show "1", "-3", "2"'] });
        const c1 = c.box(540, 92, 160, 58, "binding runs", { tone: "red", lines: ["writes null into", "each box: empty"] });
        c.arrow(a1.right, b1.left);
        c.arrow(b1.right, c1.left, { color: RED });
        c.text(20, 194, "After: the Bundle refills the model first", { size: 12.5, weight: 700, fill: GREEN });
        const a2 = c.box(20, 206, 160, 58, "onSaveInstanceState", { tone: "neutral", size: 11.5, lines: ["a, b, c, result"] });
        const b2 = c.box(275, 206, 170, 58, "onCreate(saved)", { tone: "cream", size: 11.5, lines: ["setA(...) ... setResult(...)", "then setMyequation()"] });
        const c2 = c.box(540, 206, 160, 58, "binding runs", { tone: "green", lines: ["writes 1, -3, 2", "and x1 = 2, x2 = 1"] });
        c.arrow(a2.right, b2.left, { label: "Bundle" });
        c.arrow(b2.right, c2.left, { color: GREEN });
        c.para(20, 296, "In part 1 the EditText kept its text across a rotation on its own. Here the two-way binding overwrites what Android restored.", { width: 680, size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
