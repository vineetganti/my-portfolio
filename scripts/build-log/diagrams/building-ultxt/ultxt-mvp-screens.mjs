// Diagrams for content/blog/ultxt-mvp-screens.mdx (Building ultxt, part 3).
// Drawn from the readme's MainActivity and from the runs on the emulator.
//   node scripts/build-log/draw.mjs ultxt-mvp-screens
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "ultxt-mvp-screens",
  diagrams: {
    navigation: {
      alt: "The readme's navigation graph and what Back did. Onboarding runs welcome, keygen, the PIN reveal, guardian setup, then the inbox. From the welcome screen, I have a PIN already opens restore; from the inbox, the plus button opens Add Contact, a conversation opens chat, and the gear opens profile; Add Contact opens the QR scanner. Restore, profile and the QR scanner are empty routes, and on screen they showed the teal splash circle. Chat is reachable only from a conversation, and the inbox is always given an empty list. Add Contact's Send button only goes back. After onboarding, the back stack as written held the PIN reveal, guardian setup and the inbox, because the navigation to the inbox popped up to welcome, which was already gone: Back from the inbox went to the guardian screen, then the PIN screen, then out of the app. After the fix, the navigation pops the whole graph, so the inbox is alone on the stack and Back leaves the app.",
      draw(c) {
        c.size(720, 460).title("The navigation graph, and what Back did");
        const y1 = 70;
        c.box(10, y1, 110, 52, "welcome", { size: 11.5, mono: true, tone: "neutral" });
        c.box(150, y1, 100, 52, "keygen", { size: 11.5, mono: true, tone: "neutral" });
        c.box(280, y1, 130, 52, "pin_reveal/{pin}", { size: 11.5, mono: true, tone: "neutral" });
        c.box(440, y1, 140, 52, "guardian_setup", { size: 11.5, mono: true, tone: "neutral" });
        c.box(610, y1, 100, 52, "inbox", { size: 11.5, mono: true, tone: "neutral", lines: ["always empty"] });
        c.arrow([120, y1 + 26], [150, y1 + 26]);
        c.arrow([250, y1 + 26], [280, y1 + 26]);
        c.arrow([410, y1 + 26], [440, y1 + 26]);
        c.arrow([580, y1 + 26], [610, y1 + 26]);

        const y2 = 172;
        c.box(10, y2, 110, 62, "restore", { size: 11.5, mono: true, tone: "red", lines: ["empty route"] });
        c.box(170, y2, 120, 62, "qr_scanner", { size: 11.5, mono: true, tone: "red", lines: ["empty route"] });
        c.box(330, y2, 140, 62, "add_contact", { size: 11.5, mono: true, tone: "cream", lines: ["Send only goes back"] });
        c.box(490, y2, 105, 62, "chat/{pin}", { size: 11.5, mono: true, tone: "cream", lines: ["no way in"] });
        c.box(610, y2, 100, 62, "profile", { size: 11.5, mono: true, tone: "red", lines: ["empty route"] });
        c.arrow([65, y1 + 52], [65, y2]);
        c.route([[640, y1 + 52], [640, 150], [400, 150], [400, y2]]);
        c.arrow([600, y1 + 52], [560, y2]);
        c.arrow([680, y1 + 52], [680, y2]);
        c.arrow([330, y2 + 31], [290, y2 + 31]);
        c.para(10, 262, "An empty route draws nothing, so the window's background shows: the activity keeps its splash theme, a teal circle on white.", { width: 700, size: 11 });

        const y3 = 306;
        c.text(10, y3 + 22, "Back stack after", { size: 12, weight: 700 });
        c.text(10, y3 + 38, "onboarding", { size: 12, weight: 700 });
        c.text(170, y3 + 4, "As written: popUpTo(\"welcome\") found nothing to pop", { size: 11.5, fill: RED, weight: 700 });
        c.box(170, y3 + 14, 110, 44, "pin_reveal", { size: 11, mono: true, tone: "red" });
        c.box(290, y3 + 14, 130, 44, "guardian_setup", { size: 11, mono: true, tone: "red" });
        c.box(430, y3 + 14, 80, 44, "inbox", { size: 11, mono: true, tone: "neutral" });
        c.text(525, y3 + 34, "Back: guardians,", { size: 11, fill: MUTED });
        c.text(525, y3 + 50, "PIN screen, then out", { size: 11, fill: MUTED });
        c.text(170, y3 + 84, "After the fix: popUpTo(navController.graph.id)", { size: 11.5, fill: GREEN, weight: 700 });
        c.box(170, y3 + 94, 80, 44, "inbox", { size: 11, mono: true, tone: "green" });
        c.text(265, y3 + 120, "Back leaves the app", { size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
