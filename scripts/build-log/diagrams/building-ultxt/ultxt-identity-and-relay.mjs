// Diagrams for content/blog/ultxt-identity-and-relay.mdx (Building ultxt, part 2).
// Numbers come from runs on the emulator (100,000 keys) and from the relay tests on localhost.
//   node scripts/build-log/draw.mjs ultxt-identity-and-relay
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "ultxt-identity-and-relay",
  diagrams: {
    pin: {
      alt: "How a public key becomes a PIN. The 32-byte Ed25519 public key is hashed with SHA-256, and the first 4 bytes are read as a number from 0 to 4,294,967,295. Written in base 36, a number below 36 to the 6th, 2,176,782,336, has at most 6 characters and is padded to 6. A number at or above it has 7 characters, all starting with 1, and the code keeps the first 6, dropping the last. In 100,000 keys made on the emulator, 49,141 took the second path, 50,588 PINs started with 1, and 19 PINs were shared by two keys. After the fix, the first 8 bytes are reduced modulo 36 to the 6th, so every PIN has six characters that count: 2,758 PINs started with 1, about one in 36, and one PIN was shared.",
      draw(c) {
        c.size(720, 470).title("From a public key to a PIN", "100,000 keys made on the emulator for each version");
        c.box(10, 76, 150, 62, "Public key", { size: 12, tone: "neutral", lines: ["Ed25519, 32 bytes"] });
        c.box(190, 76, 120, 62, "SHA-256", { size: 12, tone: "neutral", lines: ["32 bytes"] });
        c.box(340, 76, 370, 62, "As written: first 4 bytes as a number", { size: 12, tone: "cream", lines: ["0 to 4,294,967,295, then written in base 36"] });
        c.arrow([160, 107], [190, 107]);
        c.arrow([310, 107], [340, 107]);

        c.box(340, 166, 175, 76, "below 36⁶", { size: 12, tone: "green", lines: ["up to 6 characters,", "padded to 6"] });
        c.box(535, 166, 175, 76, "36⁶ or more", { size: 12, tone: "red", lines: ["7 characters, all", "starting with 1;", "the last one dropped"] });
        c.arrow([450, 138], [427, 166]);
        c.arrow([600, 138], [622, 166], { color: RED });
        c.text(10, 186, "36⁶ = 2,176,782,336", { size: 11.5, mono: true });
        c.text(10, 206, "about half of all", { size: 11, fill: MUTED });
        c.text(10, 222, "4-byte numbers are larger", { size: 11, fill: MUTED });

        c.text(340, 266, "As written", { size: 12, weight: 700, fill: RED });
        c.text(340, 286, "49,141 keys took the 7-character path", { size: 11.5 });
        c.text(340, 304, "50,588 PINs started with 1", { size: 11.5 });
        c.text(340, 322, "19 PINs shared by two keys", { size: 11.5 });

        c.box(10, 352, 330, 62, "After the fix: first 8 bytes mod 36⁶", { size: 12, tone: "green", lines: ["always six characters that count"] });
        c.text(370, 372, "After the fix", { size: 12, weight: 700, fill: GREEN });
        c.text(370, 392, "2,758 PINs started with 1 (about 1 in 36)", { size: 11.5 });
        c.text(370, 410, "1 PIN shared by two keys", { size: 11.5 });
        c.para(10, 438, "By chance alone, 100,000 keys spread evenly over 36⁶ PINs would share about 2. The uneven split raises that to about 22, because the long values fold 36 to 1 onto some 59 million PINs.", { width: 700, size: 11 });
      },
    },

    relay: {
      alt: "The relay as the readme writes it, and after the fix. As written, a sent message goes into a shared flow with no memory: if nobody is connected as the recipient's PIN, the relay still answers queued and the message is gone. Anyone can connect as any PIN, and two connections on one PIN both received the message. Anyone can replace a PIN's prekey bundle, and fetching a bundle never uses up its one-time prekeys. After the fix, each PIN has a mailbox that keeps up to 100 messages in memory until the owner connects. To connect, a client must sign 32 random bytes from the relay with the key its PIN comes from; another key was refused with close code 1008. A prekey bundle must be signed the same way or the upload gets 403, and each one-time prekey is handed out once.",
      draw(c) {
        c.size(720, 420).title("The relay, as written and after the fix", "tested on localhost with a small Node client");
        c.text(170, 74, "As in the readme", { size: 12.5, weight: 700, fill: RED });
        c.text(450, 74, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        const row = (y, label, a, aLines, b, bLines) => {
          c.text(10, y + 28, label, { size: 12, weight: 700 });
          c.box(170, y, 260, 70, a, { size: 11.5, tone: "red", lines: aLines });
          c.box(450, y, 260, 70, b, { size: 11.5, tone: "green", lines: bLines });
        };
        row(86, "Send, nobody", "answered queued, then gone", ["a shared flow keeps nothing for", "a PIN that isn't connected"], "kept in the PIN's mailbox", ["up to 100, in memory; arrived", "when the owner connected"]);
        c.text(10, 132, "connected", { size: 11, fill: MUTED });
        row(166, "Listen as", "anyone, as any PIN", ["two connections on one PIN", "both got the message"], "sign 32 random bytes first", ["key must give this PIN; another", "key: closed 1008 not your PIN"]);
        c.text(10, 212, "a PIN", { size: 11, fill: MUTED });
        row(246, "Upload", "anyone can replace a bundle", ["the last upload for a PIN", "wins, no check"], "signed by the PIN's key", ["otherwise 403 not_your_pin"]);
        c.text(10, 292, "prekeys", { size: 11, fill: MUTED });
        row(326, "Fetch", "one-time keys never used up", ["three fetches, the same two", "keys each time"], "each one-time key once", ["otk1, then otk2, then none"]);
        c.text(10, 372, "prekeys", { size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
