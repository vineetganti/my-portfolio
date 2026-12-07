// Diagrams for content/blog/android-volume-area.mdx (App Development, Android series part 4).
// The VolumeAreaApp readme has no diagrams; these are drawn from the code and the emulator run.
//   node scripts/build-log/draw.mjs android-volume-area
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-volume-area",
  diagrams: {
    "four-at-once": {
      alt: "The back stack after tapping the Sphere tile, top of the stack at the top. Before the fix, onItemClick starts Sphere, Cube, Cylinder and Prism one after another, so the stack is MainActivity, Sphere, Cube, Cylinder, Prism and the screen shows Prism Volume. Pressing Back shows Cylinder, then Cube, then Sphere, then the grid. After the fix, the tile's position picks one class from an array, so tapping Sphere gives MainActivity with Sphere on top, and one Back returns to the grid.",
      draw(c) {
        c.size(720, 360).title("One tap, four screens", "The back stack after tapping Sphere; the top of each stack is at the top");
        const base = 300;
        const card = (x, i, name, tone) => c.box(x, base - (i + 1) * 44 + 4, 120, 40, name, { tone, size: 12 });
        c.text(20, 82, "Before: four startActivity() calls", { size: 12.5, weight: 700, fill: RED });
        ["Grid", "Sphere", "Cube", "Cylinder", "Prism"].forEach((n, i) => card(20, i, n, i === 4 ? "red" : i === 0 ? "raised" : "neutral"));
        c.para(160, 108, "The screen shows Prism Volume, whichever tile you tapped.", { width: 200, size: 11, fill: RED });
        c.para(160, 160, "Back walks down the stack: Cylinder, Cube, Sphere, and only then the grid.", { width: 200, size: 11, fill: MUTED });
        c.text(400, 82, "After: one class, picked by position", { size: 12.5, weight: 700, fill: GREEN });
        ["Grid", "Sphere"].forEach((n, i) => card(400, i, n, i === 1 ? "green" : "raised"));
        c.para(540, 236, "screens[position] picks Sphere; one Back returns to the grid.", { width: 170, size: 11, fill: GREEN });
        c.line([20, base + 6], [140, base + 6], { color: MUTED });
        c.line([400, base + 6], [520, base + 6], { color: MUTED });
        c.text(80, base + 26, "tap Sphere", { size: 11.5, weight: 700, anchor: "middle" });
        c.text(460, base + 26, "tap Sphere", { size: 11.5, weight: 700, anchor: "middle" });
      },
    },

    "get-view": {
      alt: "How the GridView gets a tile from MyCustomAdapter. The GridView calls getView with a position and a convertView. If convertView is null, the adapter inflates grid_item_layout, finds the ImageView and TextView once, keeps them in a MyViewHolder and attaches it to the view with setTag. If convertView is an old tile, the adapter takes the holder back with getTag and skips the inflating and finding. Either way it sets the shape's name and image and returns the view to the GridView.",
      draw(c) {
        c.size(720, 320).title("getView(): a new tile, or an old one with new contents");
        const grid = c.box(20, 130, 120, 58, "GridView", { lines: ["needs tile", "at position"] });
        const check = c.box(190, 130, 140, 58, "convertView?", { tone: "cream", lines: ["an old tile,", "or null"] });
        const fresh = c.box(380, 64, 190, 66, "null: build one", { tone: "neutral", lines: ["inflate the layout,", "findViewById twice, setTag"] });
        const reuse = c.box(380, 190, 190, 66, "old tile: reuse it", { tone: "green", lines: ["getTag() gives the holder", "no inflating, no finding"] });
        const fill = c.box(610, 130, 94, 58, "fill", { lines: ["name, image,", "return"] });
        c.arrow(grid.right, check.left, { label: "getView" });
        c.arrow([check.x + check.w, check.y + 14], [fresh.x, fresh.y + 33]);
        c.arrow([check.x + check.w, check.y + 44], [reuse.x, reuse.y + 33]);
        c.arrow([fresh.x + fresh.w, fresh.y + 33], [fill.x, fill.y + 14]);
        c.arrow([reuse.x + reuse.w, reuse.y + 33], [fill.x, fill.y + 44]);
        c.para(20, 290, "RecyclerView in part 3 does the same thing, but splits it into onCreateViewHolder and onBindViewHolder and makes the holder compulsory.", { width: 680, size: 11 });
        c.flow("GridView", "convertView?", "getView", "request");
      },
    },

    "int-math": {
      alt: "Two places where Java does whole-number arithmetic before the result becomes a double. Sphere: 4 / 3 with two ints is 1, so the volume is pi times r cubed, and r = 3 gives 84.82 instead of 113.10. Cube: s * s * s with an int s is computed as an int, and 1300 cubed is 2,197,000,000, more than the int maximum of 2,147,483,647, so it wraps around to -2,097,967,296, which the app showed as V = -2.097967296E9 m^3. 1290 cubed still fits and was shown correctly.",
      draw(c) {
        c.size(720, 300).title("Whole-number math first, a double only at the end");
        c.text(20, 80, "Sphere: (4 / 3) * 3.14159 * r * r * r", { size: 12, mono: true, weight: 700 });
        c.box(20, 96, 150, 54, "4 / 3", { tone: "red", mono: true, lines: ["int ÷ int = 1"] });
        c.box(190, 96, 150, 54, "r = 3", { tone: "neutral", lines: ["V = 84.82..."] });
        c.box(190, 164, 150, 54, "should be", { tone: "green", lines: ["V = 113.10"] });
        c.para(20, 176, "The fraction is gone before π is used, so every sphere is 25% too small.", { width: 160, size: 11, fill: RED });
        c.text(380, 80, "Cube: double volume = s * s * s", { size: 12, mono: true, weight: 700 });
        c.box(380, 96, 150, 54, "s = 1290", { tone: "green", lines: ["2,146,689,000 fits"] });
        c.box(550, 96, 150, 54, "s = 1300", { tone: "red", lines: ["2,197,000,000 doesn't"] });
        c.box(550, 164, 150, 54, "shown", { tone: "red", lines: ["-2.097967296E9"] });
        c.para(380, 176, "An int holds at most 2,147,483,647; past that the product wraps to a negative number.", { width: 160, size: 11, fill: RED });
        c.para(20, 262, "The fix reads every field as a double, and writes 4.0 / 3, so no step is done in whole numbers.", { width: 680, size: 11, fill: GREEN, weight: 700 });
      },
    },
  },
};

export default post;
