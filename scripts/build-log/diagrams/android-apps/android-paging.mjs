// Diagrams for content/blog/android-paging.mdx (App Development, Android series part 9).
// Drawn from the PagingApp code and the emulator run; no poster artwork is reproduced.
//   node scripts/build-log/draw.mjs android-paging
import { GREEN, INK, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-paging",
  diagrams: {
    pipeline: {
      alt: "How a page of movies reaches the grid. MoviePagingSource.loadSingle is given a page number and asks Retrofit for movie/popular?page=N; an OkHttp interceptor adds the API key to every request, and RxJava returns the answer as a Single. The source turns the MovieResponse into a LoadResult.Page with the movies, a previous key and a next key. A Pager, configured with pages of 20, builds a Flowable of PagingData, which the ViewModel caches in its scope so a rotation reuses it. MainActivity subscribes and calls submitData on MoviesAdapter, a PagingDataAdapter, which asks for the next page as you scroll near the end, and a LoadStateAdapter footer shows the append state. Hilt injects the Glide RequestManager that loads the posters.",
      draw(c) {
        c.size(720, 370).title("One page at a time, from TMDB to the grid");
        const src = c.box(10, 76, 150, 70, "MoviePagingSource", { size: 12, tone: "cream", lines: ["loadSingle(page)", "→ LoadResult.Page"] });
        c.box(220, 76, 150, 70, "Retrofit + RxJava", { size: 12, lines: ["movie/popular?page=N", "interceptor adds the key"] });
        c.box(430, 76, 130, 70, "TMDB API", { size: 12, tone: "neutral", lines: ["20 movies a page"] });
        c.arrow([160, 98], [220, 98], { label: "page", labelSize: 10 });
        c.arrow([220, 128], [160, 128], { color: GREEN, label: "Single", labelDy: 15, labelSize: 10 });
        c.arrow([370, 98], [430, 98], { label: "GET", labelSize: 10 });
        c.arrow([430, 128], [370, 128], { color: GREEN, label: "JSON", labelDy: 15, labelSize: 10 });
        const pager = c.box(10, 196, 150, 70, "Pager", { size: 12, lines: ["PagingConfig:", "20 a page"] });
        const vm = c.box(220, 196, 150, 70, "MovieViewModel", { size: 12, tone: "cream", lines: ["Flowable<PagingData>", "cachedIn(scope)"] });
        const act = c.box(430, 196, 130, 70, "MainActivity", { size: 12, lines: ["subscribe →", "submitData"] });
        const adapter = c.box(586, 196, 128, 70, "MoviesAdapter", { size: 12, lines: ["a PagingData-", "Adapter + footer"] });
        c.arrow(src.bottom, pager.top, { color: GREEN, label: "pages", labelDx: 24, labelDy: 4, labelSize: 10 });
        c.arrow(pager.right, vm.left);
        c.arrow(vm.right, act.left);
        c.arrow(act.right, adapter.left);
        c.route([[620, 266], [620, 290], [85, 290], [85, 266]], { dash: "5 4", label: "scrolled near the end: load the next page", labelAt: [370, 290] });
        c.box(590, 310, 120, 50, "Hilt", { size: 12, tone: "neutral", lines: ["injects Glide"] });
        c.arrow([680, 310], [680, 266], { dash: "5 4" });
        c.para(10, 318, "The footer is a LoadStateAdapter: a spinner while the next page loads, or a message and Retry if it fails.", { width: 560, size: 11 });
      },
    },

    "load-states": {
      alt: "Which load state each part of the screen shows. Paging reports three: REFRESH, the first load; PREPEND, pages before the first one shown; and APPEND, pages after the last. In the original app the footer from withLoadStateFooter shows APPEND, so losing the network while scrolling gives a message and a Retry button, but REFRESH is only written to the log, so a failed first load leaves a blank screen. The readme's suggestion, withLoadStateHeaderAndFooter, adds a header for PREPEND, which still leaves REFRESH unshown; that was run offline and the screen stayed blank. The fix adds a full-screen spinner, message and Retry button driven by REFRESH.",
      draw(c) {
        c.size(720, 336).title("Three load states, and who shows each");
        c.text(225, 76, "REFRESH", { size: 12.5, weight: 700, anchor: "middle" });
        c.text(225, 92, "the first load", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(415, 76, "PREPEND", { size: 12.5, weight: 700, anchor: "middle" });
        c.text(415, 92, "pages before", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(605, 76, "APPEND", { size: 12.5, weight: 700, anchor: "middle" });
        c.text(605, 92, "pages after", { size: 11, fill: MUTED, anchor: "middle" });
        const rows = [
          ["As on GitHub", RED, ["Log.e only: blank", "red"], ["not shown", "neutral"], ["footer: message, Retry", "green"]],
          ["Readme's header", RED, ["still not shown", "red"], ["header", "green"], ["footer", "green"]],
          ["After the fix", GREEN, ["full screen: spinner,", "green", "message, Retry"], ["not needed: page 1", "neutral", "has no page before"], ["footer, plain message", "green"]],
        ];
        rows.forEach(([name, color, ...cells], k) => {
          const y = 108 + k * 66;
          c.text(10, y + 30, name, { size: 12, weight: 700, fill: color });
          cells.forEach(([label, tone, second], j) => {
            c.box(140 + j * 190, y, 170, 54, label, { size: 11.5, tone, lines: second ? [second] : [] });
          });
        });
        c.para(10, 318, "Offline launch, all three builds run: only the fix showed anything.", { width: 700, size: 11 });
      },
    },

    "last-page": {
      alt: "Where the pages end. TMDB's first page reports total_pages 1001, but it serves only pages 1 to 500 and answers page 501 with HTTP 400 and the message Invalid page: Pages start at 1 and max at 500. The original MoviePagingSource always returns page + 1 as the next key, so after page 500 it asks for 501, the footer shows HTTP 400 and Retry, and Retry asks for 501 again. The fix sets the next key to null after page min(total_pages, 500), so Paging stops.",
      draw(c) {
        c.size(720, 300).title("TMDB says 1001 pages and serves 500");
        const p1 = c.box(10, 80, 110, 54, "page 1", { size: 12, tone: "green", lines: ["total_pages: 1001"] });
        const dots = c.box(160, 80, 90, 54, "…", { size: 14, tone: "green" });
        const p500 = c.box(290, 80, 110, 54, "page 500", { size: 12, tone: "green", lines: ["HTTP 200"] });
        const p501 = c.box(470, 80, 240, 54, "page 501: HTTP 400", { size: 12, tone: "red", lines: ["Pages start at 1 and max at 500."] });
        c.arrow(p1.right, dots.left);
        c.arrow(dots.right, p500.left);
        c.arrow(p500.right, p501.left, { color: RED, label: "page + 1", labelSize: 10 });
        c.text(10, 176, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        c.text(150, 176, "nextKey = page + 1, always: the footer shows \"HTTP 400\" and Retry, and Retry asks for 501 again.", { size: 11.5, fill: INK });
        c.text(10, 216, "After the fix", { size: 12.5, weight: 700, fill: GREEN });
        c.text(150, 216, "nextKey = page < min(total_pages, 500) ? page + 1 : null", { size: 11.5, mono: true, fill: INK });
        c.text(150, 236, "After page 500 the key is null, so Paging stops asking.", { size: 11.5, fill: INK });
        c.para(10, 272, "Run on local builds that started at page 499, so the end could be reached in a few flings.", { width: 700, size: 11 });
      },
    },
  },
};

export default post;
