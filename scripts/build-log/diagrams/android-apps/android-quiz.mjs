// Diagrams for content/blog/android-quiz.mdx (App Development, Android series part 8).
// Drawn from the TheQuizApp code and the emulator run.
//   node scripts/build-log/draw.mjs android-quiz
import { GREEN, INK, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-quiz",
  diagrams: {
    server: {
      alt: "Where the questions come from. MainActivity observes QuizViewModel, which asks QuizRepository to load the questions; the repository has Retrofit send GET /quiz/myquizapi.php to http://10.0.2.2, which the emulator maps to port 80 on the development machine's own 127.0.0.1. The readme describes Apache running a PHP script that reads a MySQL table; that script and database are not in the repo, so for this run a small Node server on the same address returned the same JSON: an array of objects with question, option1 to option4 and correct_option. Gson turns the array into a QuestionList and the repository sets it on its LiveData.",
      draw(c) {
        c.size(720, 340).title("The questions come from your own machine");
        const act = c.box(10, 76, 110, 62, "MainActivity", { size: 12, lines: ["observes"] });
        const vm = c.box(200, 76, 120, 62, "QuizViewModel", { size: 12, tone: "cream", lines: ["loads once"] });
        const repo = c.box(400, 76, 120, 62, "QuizRepository", { size: 12, tone: "cream", lines: ["LiveData"] });
        const retro = c.box(600, 76, 110, 62, "Retrofit", { size: 12, lines: ["+ Gson"] });
        for (const [l, r, ask, give] of [[act, vm, "", "onChanged"], [vm, repo, "load()", "setValue"], [repo, retro, "enqueue", "QuestionList"]]) {
          if (ask) c.arrow([l.x + l.w, l.y + 20], [r.x, r.y + 20], { label: ask, labelSize: 10 });
          c.arrow([r.x, r.y + 44], [l.x + l.w, l.y + 44], { color: GREEN, label: give, labelDy: 15, labelSize: 10 });
        }
        c.box(560, 196, 150, 118, "10.0.2.2:80", { size: 12, tone: "neutral", lines: ["the emulator's name", "for the development", "machine's 127.0.0.1"] });
        c.arrow([655, 138], [655, 196], { label: "GET", labelDx: 18, labelDy: 4, labelSize: 10 });
        const php = c.box(250, 196, 270, 54, "Apache + PHP + MySQL", { size: 12, dash: "5 4", lines: ["as in the readme; not in the repo"] });
        const node = c.box(250, 260, 270, 54, "a small Node server", { size: 12, tone: "green", lines: ["this run: the same JSON, 5 questions"] });
        c.arrow([560, 223], php.right, { dash: "5 4" });
        c.arrow([560, 287], node.right);
        const json = ['[{ "question": "2 + 2 = ?",', '   "option1": "3",', '   "option2": "4", ...', '   "correct_option": "4" },', " ... ]"];
        json.forEach((line, k) => c.text(14, 214 + k * 18, line, { size: 10.5, mono: true, fill: INK }));
      },
    },

    "off-by-one": {
      alt: "Five right answers, a score of 2/5. Each column is one tap on Next or Finish. Tap 1: question 1 is on screen, the answer 4 is checked against question 1, correct, and i goes from 0 to 2. Tap 2: question 2 is on screen and the answer 15 is checked against question 3's answer 3, wrong. Tap 3: the answer 3 is checked against question 4's answer 17, wrong. Tap 4: the answer 17 is checked against question 5's answer 42, wrong. Tap 5, Finish: the answer 42 is checked against get(i - 1), question 5, correct. The score is 2 out of 5.",
      draw(c) {
        c.size(720, 330).title("Five right answers, a score of 2/5");
        const picks = ["4", "15", "3", "17", "42"];
        const checked = [1, 3, 4, 5, 5];
        const expects = ["4", "3", "17", "42", "42"];
        const iAfter = ["i: 0 → 2", "i: 2 → 3", "i: 3 → 4", "i: 4 → 5", "get(i − 1)"];
        c.text(20, 72, "on screen", { size: 11, fill: MUTED });
        for (let k = 0; k < 5; k++) {
          const x = 18 + k * 138;
          const top = c.box(x, 80, 128, 56, `question ${k + 1}`, { size: 12, tone: "neutral", lines: [`you pick ${picks[k]}`] });
          const ok = picks[k] === expects[k];
          const bottom = c.box(x, 172, 128, 56, `checks question ${checked[k]}`, { size: 12, tone: ok ? "green" : "red", lines: [`expects ${expects[k]}: ${ok ? "right" : "wrong"}`] });
          c.arrow(top.bottom, bottom.top, { color: ok ? GREEN : RED });
          c.text(x + 64, 250, iAfter[k], { size: 11, anchor: "middle", mono: true, fill: INK });
          c.text(x + 64, 266, k === 4 ? "Finish" : `tap ${k + 1}`, { size: 10.5, anchor: "middle", fill: MUTED });
        }
        c.para(20, 294, "The first tap adds 1 to i twice, so taps 2 to 4 compare your answer with the next question's answer. Finish looks back with get(i − 1), so the last question is checked against itself.", { width: 680, size: 11 });
      },
    },

    failures: {
      alt: "Three ways the server can let the app down, and what each build did. Server not running: the original's onFailure is empty, so the screen waits on Ready for the Challenge?, and picking an option and tapping Next throws a NullPointerException on questionList.size(); the fix shows Couldn't reach the quiz server. with a Retry button. HTTP 404: the original gets a null body, sets it on the LiveData, and the observer's get(0) throws a NullPointerException at launch; the fix shows The quiz server answered with HTTP 404. HTTP 200 with an empty array: the original's get(0) throws IndexOutOfBoundsException at launch; the fix shows The quiz server has no questions yet. All six were run.",
      draw(c) {
        c.size(720, 330).title("Three ways the server can let the app down");
        c.text(20, 76, "The server", { size: 12.5, weight: 700 });
        c.text(240, 76, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.text(510, 76, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        const rows = [
          ["not running", "connection refused", "onFailure is empty", ["the screen waits; pick an", "option, Next: NullPointerException"], "Couldn't reach the quiz server."],
          ["HTTP 404", "no quiz folder", "body() is null", ["setValue(null), then get(0):", "NullPointerException at launch"], "answered with HTTP 404."],
          ["200 with []", "an empty table", "get(0) on an empty list", ["IndexOutOfBoundsException", "at launch"], "has no questions yet."],
        ];
        rows.forEach(([name, why, bad, badLines, good], k) => {
          const y = 88 + k * 78;
          const s = c.box(20, y, 160, 62, name, { size: 12, tone: "neutral", lines: [why] });
          const b = c.box(220, y, 250, 62, bad, { size: 12, tone: "red", lines: badLines });
          const g = c.box(510, y, 190, 62, "message + Retry", { size: 12, tone: "green", lines: [good] });
          c.arrow(s.right, b.left, { color: RED });
          c.arrow(b.right, g.left, { color: GREEN, label: "fix", labelSize: 10 });
        });
      },
    },

    "back-stack": {
      alt: "The back stack after a quiz. Before the fix: the results screen is the only screen left after Finish; Back to Quiz starts a new MainActivity on top of it without closing it, so the system Back key returns to the old score, 2/5. After the fix: Back to Quiz starts MainActivity and calls finish() on the results screen, so the new quiz is the only screen, and Back leaves the app.",
      draw(c) {
        c.size(720, 330).title("Back to Quiz, then the system Back key");
        c.text(20, 76, "Before", { size: 12.5, weight: 700, fill: RED });
        c.box(20, 108, 150, 40, "Results 2/5", { size: 12, tone: "neutral" });
        c.box(270, 88, 150, 38, "MainActivity", { size: 12 });
        c.box(270, 130, 150, 38, "Results 2/5", { size: 12, tone: "red" });
        c.box(520, 108, 180, 40, "Results 2/5 again", { size: 12, tone: "red" });
        c.arrow([170, 128], [270, 128], { label: "Back to Quiz", labelSize: 10 });
        c.arrow([420, 128], [520, 128], { color: RED, label: "Back", labelSize: 10 });
        c.text(20, 206, "After", { size: 12.5, weight: 700, fill: GREEN });
        c.box(20, 226, 150, 40, "Results 5/5", { size: 12, tone: "neutral" });
        c.box(270, 226, 150, 40, "MainActivity", { size: 12 });
        c.box(520, 226, 180, 40, "leaves the app", { size: 12, tone: "green" });
        c.arrow([170, 246], [270, 246], { label: "Back to Quiz", labelSize: 10 });
        c.arrow([420, 246], [520, 246], { color: GREEN, label: "Back", labelSize: 10 });
        c.para(20, 296, "Each box column is the stack of screens, newest on top. The fix adds finish() after startActivity() in ResultsActivity.", { width: 680, size: 11 });
      },
    },
  },
};

export default post;
