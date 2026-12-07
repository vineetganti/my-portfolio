// Diagrams for content/blog/android-sports-and-market.mdx (App Development, Android series part 3).
// SportsApp's readme has no diagrams and MarketApp has no readme; these are drawn from the code.
//   node scripts/build-log/draw.mjs android-sports-and-market
import { GREEN, MUTED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-sports-and-market",
  diagrams: {
    "adapter-pieces": {
      alt: "The pieces of a RecyclerView list in the Sports app. A List of Sport objects holds the data. CustomAdapter turns positions into card views: it inflates card_item_layout into a SportsViewHolder and fills its text and image. RecyclerView asks the adapter for cards as it scrolls, and LinearLayoutManager decides where each card goes, one under another. A tap on a card reaches the holder's onClick, which calls the ItemClickListener that MainActivity implements, and MainActivity shows a Toast such as You chose: Tennis.",
      draw(c) {
        c.size(720, 330).title("Five small pieces make one list");
        const data = c.box(20, 70, 124, 58, "List<Sport>", { tone: "neutral", lines: ["name + image,", "five of them"] });
        const adapter = c.box(190, 70, 150, 58, "CustomAdapter", { tone: "cream", lines: ["makes and fills", "card views"] });
        const rv = c.box(386, 70, 140, 58, "RecyclerView", { lines: ["asks for cards", "as you scroll"] });
        const lm = c.box(572, 70, 128, 58, "LayoutManager", { lines: ["Linear: one", "under another"] });
        c.arrow(data.right, adapter.left);
        c.arrow(rv.left, adapter.right, { both: true, label: "cards" });
        c.arrow(lm.left, rv.right, { both: true, label: "where" });
        const holder = c.box(190, 200, 150, 58, "SportsViewHolder", { tone: "cream", lines: ["textView, imageView", "and onClick()"] });
        const listener = c.box(386, 200, 140, 58, "ItemClickListener", { lines: ["implemented by", "MainActivity"] });
        const toast = c.box(572, 200, 128, 58, "Toast", { tone: "green", lines: ['"You chose:', 'Tennis"'] });
        c.arrow(adapter.bottom, holder.top, { label: "inflates card_item_layout", labelDx: 92, labelDy: 4 });
        c.arrow(holder.right, listener.left, { label: "tap" });
        c.arrow(listener.right, toast.left);
        c.para(20, 290, "MarketApp is the same five pieces with an Item (image, title, description) in place of a Sport, and MyAdapter in place of CustomAdapter.", { width: 680, size: 11 });
        c.flow("List<Sport>", "CustomAdapter", undefined, "data")
          .flow("RecyclerView", "CustomAdapter", undefined, "request")
          .flow("CustomAdapter", "RecyclerView", undefined, "data")
          .flow("SportsViewHolder", "ItemClickListener", "tap", "request")
          .flow("ItemClickListener", "Toast", undefined, "request");
      },
    },

    recycling: {
      alt: "Recycling, measured. On a local copy the five sports were repeated 20 times to make 100 cards, and two log lines counted the adapter's calls while swiping from top to bottom. About three cards fit on screen. When card 40 scrolls off the top, its view is not destroyed: it is bound to position 44 and comes back at the bottom. Over the whole scroll onCreateViewHolder ran 7 times and onBindViewHolder ran 100 times, once for each position from 0 to 99.",
      draw(c) {
        c.size(720, 350).title("100 cards, 7 views: the list reuses what scrolls away");
        c.box(55, 60, 140, 40, "40: scrolled off", { tone: "neutral", dash: "5 4", size: 11.5 });
        c.rect(40, 110, 170, 168, { tone: "plain", rx: 14 });
        ["41", "42", "43"].forEach((n, i) => c.box(55, 122 + i * 50, 140, 42, `card ${n}`, { size: 12 }));
        c.box(55, 290, 140, 40, "44: next", { tone: "cream", dash: "5 4", size: 11.5 });
        c.route([[195, 80], [236, 80], [236, 310], [197, 310]], { color: GREEN });
        c.text(246, 190, "same view,", { size: 11, fill: GREEN, weight: 700 });
        c.text(246, 206, "bound again", { size: 11, fill: GREEN, weight: 700 });
        c.box(350, 72, 350, 60, "100 cards in the list", { lines: ["the five sports repeated 20 times, on a local copy"] });
        c.box(350, 150, 350, 60, "7 views created", { tone: "green", lines: ["onCreateViewHolder ran 7 times"] });
        c.box(350, 228, 350, 60, "100 binds", { tone: "cream", lines: ["onBindViewHolder ran once per position, 0 to 99"] });
        c.para(350, 314, "Counted with two Log.d lines while swiping from the top of the list to the bottom.", { width: 350, size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
