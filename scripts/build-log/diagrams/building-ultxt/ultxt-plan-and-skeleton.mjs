// Diagrams for content/blog/ultxt-plan-and-skeleton.mdx (Building ultxt, part 1).
// Drawn from the repo's readme and files, and from the emulator runs.
//   node scripts/build-log/draw.mjs ultxt-plan-and-skeleton
import { GREEN, MUTED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "ultxt-plan-and-skeleton",
  diagrams: {
    plan: {
      alt: "The readme's plan next to the repo. Setup: the project with its dependencies, nine XML design files and Theme.kt are all in the repo. Phase 1, four to six weeks of learning Kotlin, Compose and navigation, leaves no code behind. Phase 2, six to eight weeks: step 1, the identity code, is in the repo; step 2 the seed phrase, step 3 the relay server and step 4 the encrypted message flow are only in the readme. Phase 3, six to eight weeks: the seven screens, the navigation that wires them and the Application class are only in the readme, although the manifest already names the Application class. In all, 246 lines of Kotlin in the repo against a 2,330-line readme.",
      draw(c) {
        c.size(720, 430).title("The plan, and what the repo holds", "readme.md is 2,330 lines; the repo's Kotlin is 246");
        const row = (y, label, sub) => {
          c.text(10, y + 26, label, { size: 12.5, weight: 700 });
          c.text(10, y + 43, sub, { size: 11, fill: MUTED });
        };
        row(70, "Setup", "the skeleton");
        c.box(150, 70, 175, 62, "Project and dependencies", { size: 11.5, tone: "green", lines: ["build.gradle.kts, manifest"] });
        c.box(340, 70, 175, 62, "Design system", { size: 11.5, tone: "green", lines: ["9 XML files: colours,", "sizes, strings, shapes"] });
        c.box(530, 70, 180, 62, "Theme.kt", { size: 11.5, tone: "green", lines: ["the teal palette in Compose"] });

        row(148, "Phase 1", "4 to 6 weeks");
        c.box(150, 148, 560, 46, "Learn Kotlin, Compose, navigation and ViewModel", { size: 11.5, tone: "plain", lines: [] });

        row(210, "Phase 2", "6 to 8 weeks");
        c.box(150, 210, 130, 62, "1 Identity", { size: 11.5, tone: "green", lines: ["KeyManager,", "IdentityStore"] });
        c.box(290, 210, 130, 62, "2 Seed phrase", { size: 11.5, tone: "plain", lines: ["24 words, BIP39"] });
        c.box(430, 210, 130, 62, "3 Relay server", { size: 11.5, tone: "plain", lines: ["Ktor, its own", "project"] });
        c.box(570, 210, 140, 62, "4 Encrypted flow", { size: 11.5, tone: "plain", lines: ["Room, SQLCipher,", "libsignal"] });

        row(288, "Phase 3", "6 to 8 weeks");
        c.box(150, 288, 200, 62, "7 screens", { size: 11.5, tone: "plain", lines: ["Welcome to Add Contact"] });
        c.box(360, 288, 160, 62, "Navigation", { size: 11.5, tone: "plain", lines: ["MainActivity's NavHost"] });
        c.box(530, 288, 180, 62, "UltxtApplication", { size: 11.5, tone: "red", lines: ["named in the manifest,", "missing from the repo"] });

        c.rect(150, 372, 14, 14, { tone: "green", rx: 3 });
        c.text(170, 383, "in the repo", { size: 11 });
        c.rect(260, 372, 14, 14, { tone: "plain", rx: 3 });
        c.text(280, 383, "only in the readme", { size: 11 });
        c.rect(410, 372, 14, 14, { tone: "red", rx: 3 });
        c.text(430, 383, "referenced but missing", { size: 11 });
        c.para(150, 410, "The readme's own estimate for all three phases is 4 to 5 months.", { width: 560, size: 11 });
      },
    },

    "launch-path": {
      alt: "Three things stood between the repo and a running app, each found by running it. First, Gradle could not find the BIP39 library, which is not on Maven Central or Google's Maven, so the build failed; nothing used it yet, so the line was commented out and the build succeeded. Second, the app crashed at launch with ClassNotFoundException, because the manifest names UltxtApplication and the repo has no such class; adding the class from the readme fixed that. Third, Android showed a 16 KB page size dialog naming four native libraries, SQLCipher, JNA, libsignal and libsodium; with JNA 5.19.1, lazysodium 5.2.0, and libsignal and SQLCipher left out until something uses them, the dialog was gone and the app showed Hello Android.",
      draw(c) {
        c.size(720, 400).title("From the repo to a running app: three stops");
        const heads = ["What I did", "What happened", "What got past it"];
        [10, 250, 490].forEach((x, k) => c.text(x, 70, heads[k], { size: 11.5, fill: MUTED }));
        const step = (y, a, b, bLines, bTone, d, dLines) => {
          c.box(10, y, 200, 62, a, { size: 12, tone: "neutral" });
          c.box(250, y, 200, 62, b, { size: 11.5, tone: bTone, lines: bLines });
          c.box(490, y, 220, 62, d, { size: 11.5, tone: "green", lines: dLines });
          c.arrow([210, y + 31], [250, y + 31]);
          c.arrow([450, y + 31], [490, y + 31], { color: GREEN });
        };
        step(84, "Build", "Could not find BIP39", ["not on Maven Central", "or Google's Maven"], "red", "Comment the line out", ["nothing uses it yet"]);
        step(164, "Launch", "ClassNotFoundException", ["UltxtApplication isn't", "in the repo"], "red", "Add the class", ["copied from the readme"]);
        step(244, "Launch again", "16 KB page size dialog", ["4 native libraries", "not aligned"], "amber", "Newer JNA and lazysodium", ["libsignal, SQLCipher out", "until something uses them"]);
        c.box(490, 336, 220, 40, "Hello Android!", { size: 12, tone: "green" });
        c.arrow([600, 306], [600, 336], { color: GREEN });
        c.para(10, 340, "Each stop was found by running the app on an Android 17 emulator. The dialog appears on every launch until the libraries are fixed.", { width: 460, size: 11 });
      },
    },
  },
};

export default post;
