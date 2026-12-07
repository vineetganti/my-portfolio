// Diagrams for content/blog/android-chat.mdx (App Development, Android series part 11).
// Drawn from the ChatApp code and the emulator runs; no project ids, keys or user ids appear.
//   node scripts/build-log/draw.mjs android-chat
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-chat",
  diagrams: {
    backends: {
      alt: "The same app against two backends. Against the real Firebase project, anonymous sign-in worked, but the Realtime Database refused the read at the root with Permission denied, so the groups screen stayed empty and said nothing. For the rest of the run, a local-only Application class sent Auth to the emulator on port 9099 with useEmulator, and a string resource pointed the database at the emulator on port 9000, both reached as 10.0.2.2. The database emulator tells the client to reconnect to 127.0.0.1:9000, which on the phone only works through adb reverse. The emulators allowed any signed-in user to read and write.",
      draw(c) {
        c.size(720, 330).title("One app, two backends");
        c.box(10, 136, 160, 70, "ChatApp", { size: 12, lines: ["on the Android", "emulator"] });
        c.box(230, 76, 150, 62, "Firebase project", { size: 12, tone: "neutral", lines: ["as on GitHub"] });
        c.box(400, 76, 140, 62, "Auth", { size: 12, tone: "green", lines: ["anonymous", "sign-in worked"] });
        c.box(560, 76, 150, 62, "Realtime Database", { size: 12, tone: "red", lines: ["every read refused:", "Permission denied"] });
        c.box(230, 206, 150, 62, "Emulator Suite", { size: 12, tone: "neutral", lines: ["10.0.2.2 from", "the phone"] });
        c.box(400, 206, 140, 62, "Auth :9099", { size: 12, tone: "green", lines: ["useEmulator()"] });
        c.box(560, 206, 150, 62, "Database :9000", { size: 12, tone: "green", lines: ["by URL, plus", "adb reverse"] });
        c.arrow([170, 156], [230, 107]);
        c.arrow([170, 186], [230, 237], { dash: "5 4" });
        c.para(10, 296, "The database's address came from a string resource, not useEmulator (see Reproduce). Its emulator asks the client to reconnect to 127.0.0.1:9000, which the phone reaches only through adb reverse.", { width: 700, size: 11 });
      },
    },

    "data-layout": {
      alt: "Where the data lives. As on GitHub, every group is a key at the root of the database, its messages are stored under it, and the groups screen listens at the root. So the groups listener receives every message of every group: with 1,000 messages in the Kotlin group, it received 101,415 bytes to show two names that take 20 bytes. Each message also stores a mine field. After the fix, group names live under groups, each set to true, and messages live under messages and then the group name. The groups listener reads only groups, 30 bytes, however many messages there are, and the messages listener reads one group's messages. Messages no longer store mine.",
      draw(c) {
        c.size(720, 410).title("Where the data lives, and what the groups screen downloads");
        const mono = { mono: true, size: 12 };
        const small = { mono: true, size: 11, fill: MUTED };
        const tag = (x, y, t, fill) => c.text(x, y, t, { size: 11, weight: 700, fill, anchor: "end" });

        c.text(10, 70, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.rect(10, 82, 340, 180, { tone: "plain" });
        c.text(26, 108, "/  (the root)", { ...mono, weight: 700 });
        tag(338, 108, "groups listener", RED);
        c.text(42, 134, "Android", mono);
        tag(338, 134, "messages listener", MUTED);
        c.text(58, 156, "-P8Br…: senderId, text,", small);
        c.text(58, 172, "        time, mine: true", small);
        c.text(42, 200, "Kotlin", mono);
        c.text(58, 222, "1,000 messages", small);
        c.text(42, 248, "v1.0 crashes, a/b nests", { size: 11, fill: RED });
        c.box(10, 276, 340, 62, "groups listener: 101,415 bytes", { size: 12, tone: "red", lines: ["the whole database, to show two names", "that take 20 bytes"] });

        c.text(370, 70, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        c.rect(370, 82, 340, 180, { tone: "plain" });
        c.text(386, 108, "/groups", { ...mono, weight: 700 });
        tag(698, 108, "groups listener", GREEN);
        c.text(402, 132, "Android: true", small);
        c.text(402, 150, "Kotlin: true", small);
        c.text(386, 180, "/messages", { ...mono, weight: 700 });
        c.text(402, 204, "Android", mono);
        tag(698, 204, "messages listener", GREEN);
        c.text(418, 224, "-P8Br…: senderId, text, time", small);
        c.text(402, 250, "Kotlin", mono);
        c.text(468, 250, "1,000 messages", small);
        c.box(370, 276, 340, 62, "groups listener: 30 bytes", { size: 12, tone: "green", lines: ["only the names, however many", "messages there are"] });

        c.para(10, 362, "A group's name is its key, and keys can't contain . $ # [ ] or /. The fix checks names before writing, and @Exclude keeps the mine flag, which only means something on one phone, out of the database.", { width: 700, size: 11 });
      },
    },

    listeners: {
      alt: "How many times the chat screen's listener fired for one new message. As on GitHub, every onCreate of the chat screen adds a new listener and none is ever removed, and the screen is created again on each rotation: one fire with no rotation, three after two rotations, seven after six. The groups screen's listener, still attached at the root, also fired for every message. After the fix, the repository adds each listener once and removes both when the ViewModel is cleared: one fire after six rotations, and the groups listener no longer fires for messages.",
      draw(c) {
        c.size(720, 340).title("One new message: how many times the chat screen reloads");
        const xs = [140, 290, 440];
        const heads = ["no rotation", "after 2 rotations", "after 6 rotations"];
        heads.forEach((t, k) => c.text(xs[k] + 65, 76, t, { size: 11.5, fill: MUTED, anchor: "middle" }));
        c.text(10, 118, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.text(10, 134, "listener fires", { size: 11, fill: MUTED });
        ["1", "3", "7"].forEach((n, k) => c.box(xs[k], 90, 130, 62, `${n}×`, { size: 18, tone: k ? "red" : "cream" }));
        c.box(590, 90, 120, 62, "groups listener", { size: 11.5, tone: "red", lines: ["fires too, on", "every message"] });
        c.text(10, 208, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        c.text(10, 224, "listener fires", { size: 11, fill: MUTED });
        c.box(xs[0], 180, 130, 62, "1×", { size: 18, tone: "green" });
        c.box(xs[2], 180, 130, 62, "1×", { size: 18, tone: "green" });
        c.box(590, 180, 120, 62, "groups listener", { size: 11.5, tone: "green", lines: ["quiet: messages", "aren't under it"] });
        c.text(xs[1] + 65, 215, "(not counted)", { size: 11, fill: MUTED, anchor: "middle" });
        c.para(10, 272, "Counted with one log line in each listener. Rotation creates the screen again, and each onCreate asked the repository for messages, which added another listener and never removed one. The fix adds a listener only if there isn't one, and removes both in the ViewModel's onCleared().", { width: 700, size: 11 });
      },
    },

    offline: {
      alt: "A message sent with no connection. In both versions it shows on screen at once. As on GitHub, the write waits in memory: when the connection came back it reached the database about five seconds later, but when the app was closed first, the message was gone after reopening, from the screen and the database. After the fix, an Application class turns on disk persistence, so the queued write survives the app being closed and reached the database two seconds after the app was reopened online.",
      draw(c) {
        c.size(720, 330).title("A message sent offline");
        c.box(10, 120, 130, 70, "Send, offline", { size: 12, tone: "neutral", lines: ["shows on screen", "at once"] });
        c.text(170, 70, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.box(170, 82, 150, 62, "queued in memory", { size: 12, tone: "cream", lines: ["no persistence"] });
        c.box(380, 82, 150, 62, "back online", { size: 12, tone: "green", lines: ["in the database", "about 5 s later"] });
        c.box(560, 82, 150, 62, "app closed first", { size: 12, tone: "red", lines: ["gone, from the screen", "and the database"] });
        c.arrow([140, 140], [170, 113]);
        c.arrow([320, 113], [380, 113], { color: GREEN });
        c.route([[250, 144], [250, 156], [635, 156], [635, 144]], { color: RED });
        c.text(170, 196, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        c.box(170, 208, 150, 62, "queued on disk", { size: 12, tone: "green", lines: ["setPersistence", "Enabled(true)"] });
        c.box(380, 208, 330, 62, "app closed, then reopened online", { size: 12, tone: "green", lines: ["in the database 2 s after reopening"] });
        c.arrow([140, 170], [170, 239]);
        c.arrow([320, 239], [380, 239], { color: GREEN });
        c.para(10, 296, "Offline here means Wi-Fi and mobile data turned off on the phone, with the app connected to 10.0.2.2 so the switch really cut it.", { width: 700, size: 11 });
      },
    },
  },
};

export default post;
