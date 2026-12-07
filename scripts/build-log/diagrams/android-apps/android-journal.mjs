// Diagrams for content/blog/android-journal.mdx (App Development, Android series part 10).
// Drawn from the JournalApp code and the emulator runs; no project ids or keys appear.
//   node scripts/build-log/draw.mjs android-journal
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-journal",
  diagrams: {
    backends: {
      alt: "The same app against two backends. Against the real Firebase project, sign-up and sign-in worked, but Firestore answered every read with PERMISSION_DENIED and Storage refused the photo upload with HTTP 403, so nothing could be saved or listed. For the rest of the run, a local-only Application class called useEmulator so Auth, Firestore and Storage went to the Firebase Local Emulator Suite on the development machine, which the Android emulator reaches as 10.0.2.2, on ports 9099, 8080 and 9199. The emulators ran with rules that let any signed-in user read and write.",
      draw(c) {
        c.size(720, 330).title("One app, two backends");
        c.box(10, 136, 160, 70, "JournalApp", { size: 12, lines: ["on the Android", "emulator"] });
        c.box(230, 76, 130, 62, "Firebase project", { size: 12, tone: "neutral", lines: ["as on GitHub"] });
        c.box(380, 76, 105, 62, "Auth", { size: 12, tone: "green", lines: ["sign-up worked"] });
        c.box(495, 76, 105, 62, "Firestore", { size: 12, tone: "red", lines: ["PERMISSION_", "DENIED"] });
        c.box(610, 76, 100, 62, "Storage", { size: 12, tone: "red", lines: ["HTTP 403"] });
        c.box(230, 206, 130, 62, "Emulator Suite", { size: 12, tone: "neutral", lines: ["useEmulator:", "10.0.2.2"] });
        c.box(380, 206, 105, 62, "Auth", { size: 12, tone: "green", lines: [":9099"] });
        c.box(495, 206, 105, 62, "Firestore", { size: 12, tone: "green", lines: [":8080"] });
        c.box(610, 206, 100, 62, "Storage", { size: 12, tone: "green", lines: [":9199"] });
        c.arrow([170, 156], [230, 107]);
        c.arrow([170, 186], [230, 237], { dash: "5 4" });
        c.para(10, 296, "10.0.2.2 is how the Android emulator reaches the development machine. The emulators allowed any signed-in user to read and write. The only change to the app was one Application class and a network config, both local only.", { width: 700, size: 11 });
      },
    },

    "save-flow": {
      alt: "Saving one entry takes three calls, and what each failure showed. Save Post first uploads the photo to Storage as journal_images/my_image_ followed by the time in seconds, then asks Storage for the photo's download URL, then adds a Journal document with the title, thoughts, URL, user id, user name and time to the Journal collection in Firestore, and finally returns to the list. In the original, a failed upload shows the toast Failed !!!!, which is what the real project gave; the download URL step has no failure listener, so the spinner would keep spinning; a failed add shows Failed : and the message but leaves the spinner spinning; and success starts a second list screen before finishing. After the fix, every failure goes to one saveFailed method that stops the spinner, enables Save again and shows Couldn't save: with the message, and success just finishes, back to the list underneath.",
      draw(c) {
        c.size(720, 380).title("One save, three calls, and what a failure shows");
        const save = c.box(10, 76, 110, 62, "Save Post", { size: 12, tone: "neutral", lines: ["photo, title,", "thoughts"] });
        const steps = [
          ["1. Storage", ["putFile(photo)", "my_image_<seconds>"]],
          ["2. Storage", ["getDownloadUrl()", "the photo's URL"]],
          ["3. Firestore", ["add(journal) to", "Journal"]],
          ["4. Done", ["back to", "the list"]],
        ];
        const tops = steps.map(([name, lines], j) => c.box(140 + j * 145, 76, 125, 62, name, { size: 12, tone: j === 3 ? "green" : "cream", lines }));
        c.arrow(save.right, tops[0].left);
        for (let j = 0; j < 3; j++) c.arrow(tops[j].right, tops[j + 1].left);
        c.text(10, 196, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.text(10, 212, "if it fails", { size: 11, fill: MUTED });
        const before = [
          ["\"Failed !!!!\"", ["no reason; the 403", "only in the log"]],
          ["no listener", ["the spinner would", "keep spinning"]],
          ["\"Failed : \" + msg", ["the spinner keeps", "spinning"]],
          ["a second list", ["started, then", "finish()"]],
        ];
        before.forEach(([name, lines], j) => c.box(140 + j * 145, 170, 125, 62, name, { size: 11.5, tone: "red", lines }));
        c.text(10, 286, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        c.box(140, 260, 415, 62, "saveFailed(e), for all three", { size: 11.5, tone: "green", lines: ["spinner off, Save enabled again, and", "a toast: \"Couldn't save: \" + the message"] });
        c.box(575, 260, 125, 62, "finish()", { size: 11.5, tone: "green", lines: ["back to the list", "underneath"] });
        c.para(10, 346, "Run: the failed upload (the real project) and the success (the emulators). Read from the code: the failures of steps 2 and 3, which neither backend produced.", { width: 700, size: 11 });
      },
    },

    "back-stack": {
      alt: "The back stack around a save. As on GitHub: the login screen is never finished, and after a save the add screen starts a second list screen, so the stack is Login, a list with no cards, and a new list with one card. Back returns to the older list, whose onStart loads the entry again: one card. Add and Back makes it two cards, the same entry twice, and again makes three. After the fix: signing in clears the task, so the list is the only screen; a save finishes back to that list, which clears and reloads, newest first; Add and Back shows each entry once; and Back from the list leaves the app.",
      draw(c) {
        c.size(720, 400).title("Back, after a save");
        const xs = [10, 200, 390, 580];
        const w = 125;
        c.text(10, 70, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.box(xs[0], 82, w, 34, "List: 1 card", { size: 11.5, tone: "cream" });
        c.box(xs[0], 120, w, 34, "List: 0 cards", { size: 11.5 });
        c.box(xs[0], 158, w, 34, "Login", { size: 11.5, tone: "neutral" });
        c.box(xs[1], 120, w, 34, "List: 1 card", { size: 11.5 });
        c.box(xs[1], 158, w, 34, "Login", { size: 11.5, tone: "neutral" });
        c.box(xs[2], 120, w, 34, "List: 2 cards", { size: 11.5, tone: "red" });
        c.box(xs[2], 158, w, 34, "Login", { size: 11.5, tone: "neutral" });
        c.box(xs[3], 120, w, 34, "List: 3 cards", { size: 11.5, tone: "red" });
        c.box(xs[3], 158, w, 34, "Login", { size: 11.5, tone: "neutral" });
        c.arrow([xs[0] + w, 137], [xs[1], 137], { label: "Back", labelSize: 10 });
        c.arrow([xs[1] + w, 137], [xs[2], 137], { color: RED, label: "Add, Back", labelSize: 10 });
        c.arrow([xs[2] + w, 137], [xs[3], 137], { color: RED, label: "Add, Back", labelSize: 10 });
        const notes = ["after Save", "the entry, once", "the same entry twice", "three times"];
        notes.forEach((t, k) => c.text(xs[k] + w / 2, 210, t, { size: 11, fill: MUTED, anchor: "middle" }));

        c.text(10, 252, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        c.box(xs[0], 264, w, 34, "List: newest first", { size: 11.5, tone: "green" });
        c.box(xs[1], 264, w, 34, "List: each once", { size: 11.5, tone: "green" });
        c.box(xs[2], 264, w, 34, "List: each once", { size: 11.5, tone: "green" });
        c.box(xs[3], 264, w, 34, "leaves the app", { size: 11.5, tone: "green" });
        c.arrow([xs[0] + w, 281], [xs[1], 281], { color: GREEN, label: "Add, Back", labelSize: 10 });
        c.arrow([xs[1] + w, 281], [xs[2], 281], { color: GREEN, label: "Add, Back", labelSize: 10 });
        c.arrow([xs[2] + w, 281], [xs[3], 281], { color: GREEN, label: "Back", labelSize: 10 });
        c.text(xs[0] + w / 2, 316, "after Save", { size: 11, fill: MUTED, anchor: "middle" });
        c.para(10, 350, "Each column is the stack of screens, newest on top. The original never finishes Login, and Save starts a new list; the fix clears the task at sign-in and just finishes after Save, and onStart clears the list before it reloads.", { width: 700, size: 11 });
      },
    },
  },
};

export default post;
