// Writes the series list into every "Android, one app at a time" post, between the two marker comments,
// with the current post in bold. Parts that aren't written yet are listed without a link, so the reader
// sees the whole learning order. Run it after adding a post:  node scripts/build-log/android-callouts.mjs
import fs from "node:fs";
import path from "node:path";

// In learning order: [slug, title, one-line blurb]. A post's file name must be its slug.
const PARTS = [
  ["android-currency-converter", "Currency converter", "one screen in Kotlin, a button, and a dot that disappears."],
  ["android-lottery", "Lottery numbers", "a second screen, an Intent with extras, and six random numbers to share."],
  ["android-sports-and-market", "Sports and market lists", "RecyclerView, a custom adapter and a click listener."],
  ["android-volume-area", "Volume and area", "a GridView of shapes, a custom adapter, and one screen per shape."],
  ["android-quadratic-solver", "Quadratic solver", "data binding, where the layout reads and writes an object."],
  ["android-contacts-manager", "Contacts manager", "Room, a ViewModel, LiveData, and a Save button that opened a second list."],
  ["android-movies", "Movies", "Retrofit, Gson and Glide, for a list from a web API."],
  ["android-quiz", "Quiz", "Retrofit to a PHP server on your own machine, and a quiz whose state lives in a ViewModel."],
  ["android-paging", "Paging", "Paging 3, Hilt and RxJava, for a movie grid that loads as you scroll."],
  ["android-journal", "Journal", "Firebase Auth, Firestore and Storage, for a journal with sign-up."],
  ["android-chat", "Chat", "the Firebase Realtime Database, with groups and live messages."],
];

const START = "{/* series:start */}";
const END = "{/* series:end */}";
const NOTE =
  "I started learning Android on Udemy, with Abbass Masri's Android course (Master Coding), and these apps follow it, one new idea per app. Each post builds the app again, runs it on an Android emulator and marks every result: ✅ ran, or 📘 from the code or docs only. Parts without a link aren't written yet.";

const dir = path.join(process.cwd(), "content/blog");
const exists = (slug) => fs.existsSync(path.join(dir, `${slug}.mdx`));

function callout(current) {
  const items = PARTS.map(([slug, title, blurb], i) => {
    if (slug === current) return `${i + 1}. **${title}** (this post): ${blurb}`;
    if (exists(slug)) return `${i + 1}. [${title}](/blog/${slug}): ${blurb}`;
    return `${i + 1}. ${title}: ${blurb}`;
  });
  return `<Callout type="info" title="Android, one app at a time">\n\n${items.join("\n")}\n\n${NOTE}\n\n</Callout>`;
}

for (const [slug] of PARTS) {
  if (!exists(slug)) continue;
  const file = path.join(dir, `${slug}.mdx`);
  const text = fs.readFileSync(file, "utf8");
  const a = text.indexOf(START);
  const b = text.indexOf(END);
  if (a === -1 || b === -1) throw new Error(`${slug}: no series markers`);
  fs.writeFileSync(file, `${text.slice(0, a + START.length)}\n\n${callout(slug)}\n\n${text.slice(b)}`);
  console.log(`${slug}: series list written`);
}
