// Diagrams for content/blog/android-movies.mdx (App Development, Android series part 7).
// Drawn from the TheMovieApp code and the emulator run; no poster artwork is reproduced.
//   node scripts/build-log/draw.mjs android-movies
import { AMBER, GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

// An ellipse in the palette's amber tone (the canvas has circles only).
const ellipse = (c, cx, cy, rx, ry) =>
  c.parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fde3ad" stroke="${AMBER}" stroke-width="1.5"/>`);

const post = {
  slug: "android-movies",
  diagrams: {
    "two-crashes": {
      alt: "Two crashes before the first poster. As the code is on GitHub: the app starts, Retrofit sends the request on OkHttp's background thread, and because the manifest has no INTERNET permission the lookup of the server's name fails with SecurityException: Permission denied (missing INTERNET permission?), which closes the app about 1.6 seconds after launch. With the permission added: the request returns HTTP 200 with 20 movies, MainActivity calls new MovieAdapter(this, movies), and the only constructor that accepts a MainActivity and then an ArrayList has an empty body, so the adapter's list stays null and getItemCount throws a NullPointerException.",
      draw(c) {
        c.size(720, 330).title("Two crashes before the first poster");
        c.text(20, 80, "As on GitHub", { size: 12.5, weight: 700, fill: RED });
        const a1 = c.box(20, 92, 130, 58, "launch", { tone: "neutral", lines: ["onCreate()"] });
        const b1 = c.box(220, 92, 180, 58, "request", { lines: ["on OkHttp's thread"] });
        const d1 = c.box(470, 92, 230, 58, "SecurityException", { tone: "red", lines: ["missing INTERNET permission?", "app closes after 1.6 s"] });
        c.arrow(a1.right, b1.left, { label: "enqueue", labelSize: 10 });
        c.arrow(b1.right, d1.left, { color: RED });
        c.text(20, 196, "With the permission added", { size: 12.5, weight: 700, fill: RED });
        const a2 = c.box(20, 208, 130, 58, "200, 20 movies", { tone: "neutral", lines: ["onChanged()"] });
        const b2 = c.box(220, 208, 180, 58, "new MovieAdapter", { mono: true, size: 11.5, lines: ["(this, movies)"] });
        const d2 = c.box(470, 208, 230, 58, "NullPointerException", { tone: "red", lines: ["in getItemCount():", "the list is still null"] });
        c.arrow(a2.right, b2.left);
        c.arrow(b2.right, d2.left, { color: RED, label: "empty body", labelSize: 10 });
        c.para(20, 296, "Only the (MainActivity, ArrayList) constructor takes the arguments in that order, and its body is empty. The (ArrayList, Context) one that stores them is never called.", { width: 680, size: 11 });
      },
    },

    journey: {
      alt: "Where the movies come from, after the fix. MainActivity observes the ViewModel's LiveData once, in onCreate. MainActivityViewModel calls the repository's loadPopularMovies once, when it is created, and again on each pull to refresh. MovieRepository asks Retrofit for movie/popular with the API key; Retrofit sends the request to the TMDB API, Gson turns the JSON into a Result with a list of Movie objects, and the repository sets that list on its LiveData, which reaches MainActivity. Each card binds the title and rating with data binding, and a @BindingAdapter for posterPath hands the poster's path to Glide, which loads it from image.tmdb.org at width 500.",
      draw(c) {
        c.size(720, 330).title("Down for requests, back up through LiveData");
        const act = c.box(10, 76, 92, 66, "MainActivity", { size: 12, lines: ["observes once"] });
        const vm = c.box(162, 76, 92, 66, "ViewModel", { size: 12, tone: "cream", lines: ["loads once,", "refresh()"] });
        const repo = c.box(314, 76, 92, 66, "Repository", { size: 12, tone: "cream", lines: ["LiveData:", "movies, error"] });
        const retro = c.box(466, 76, 92, 66, "Retrofit", { size: 12, lines: ["+ Gson"] });
        const tmdb = c.box(618, 76, 92, 66, "TMDB API", { size: 12, tone: "neutral", lines: ["movie/popular"] });
        const pair = [[act, vm, "refresh", "onChanged"], [vm, repo, "load", "setValue"], [repo, retro, "enqueue", "Result"], [retro, tmdb, "GET", "JSON"]];
        for (const [l, r, ask, give] of pair) {
          c.arrow([l.x + l.w, l.y + 22], [r.x, r.y + 22], { label: ask, labelSize: 10 });
          c.arrow([r.x, r.y + 48], [l.x + l.w, l.y + 48], { color: GREEN, label: give, labelDy: 15, labelSize: 10 });
        }
        const card = c.box(20, 206, 150, 66, "card binding", { lines: ["@{movie.title}", "bind:posterPath"] });
        const glide = c.box(250, 206, 150, 66, "loadImage()", { tone: "cream", lines: ["@BindingAdapter", "calls Glide"] });
        const img = c.box(480, 206, 220, 66, "image.tmdb.org", { tone: "neutral", lines: ["/t/p/w500 + poster_path"] });
        c.arrow(card.right, glide.left, { label: "path" });
        c.arrow(glide.right, img.left, { label: "load" });
        c.para(20, 304, "The fix moves the first load into the ViewModel, which survives a rotation, so turning the phone no longer sends a request.", { width: 680, size: 11, fill: MUTED });
        c.flow("MainActivity", "ViewModel", "refresh", "request")
          .flow("ViewModel", "Repository", "load", "request")
          .flow("Repository", "Retrofit", "enqueue", "request")
          .flow("Retrofit", "TMDB API", "GET", "request")
          .flow("TMDB API", "Retrofit", "JSON", "data")
          .flow("Retrofit", "Repository", "Result", "data")
          .flow("Repository", "ViewModel", "setValue", "data")
          .flow("ViewModel", "MainActivity", "onChanged", "data");
      },
    },

    refresh: {
      alt: "One pull to refresh, counted with log lines. Before the fix: the pull calls getPopularMovies again, which adds a second observer and sends a request. The new observer gets the list that is already there at once, so a first new adapter is made; when the response arrives both observers run, making a second and a third adapter. setRefreshing(false) is never called, so the spinner was still turning 30 seconds later, and a second pull sent no request at all, because the layout ignores pulls while it is refreshing. After the fix: the pull calls viewModel.refresh, one request is sent, the single observer passes the list to setMovies on the one adapter, and setRefreshing(false) stops the spinner; a second pull sent a second request.",
      draw(c) {
        c.size(720, 330).title("One pull to refresh, counted");
        c.text(20, 80, "Before", { size: 12.5, weight: 700, fill: RED });
        const p1 = c.box(20, 92, 100, 62, "pull", { tone: "neutral", lines: ["onRefresh()"] });
        const o1 = c.box(150, 92, 150, 62, "observe() again", { lines: ["2 observers,", "1 request"] });
        const a1 = c.box(330, 92, 160, 62, "3 new adapters", { tone: "red", lines: ["1 at once (old list),", "2 when it arrives"] });
        const s1 = c.box(520, 92, 180, 62, "spinner never stops", { tone: "red", lines: ["the next pull", "sends nothing"] });
        c.arrow(p1.right, o1.left);
        c.arrow(o1.right, a1.left);
        c.arrow(a1.right, s1.left, { color: RED });
        c.text(20, 196, "After", { size: 12.5, weight: 700, fill: GREEN });
        const p2 = c.box(20, 208, 100, 62, "pull", { tone: "neutral", lines: ["onRefresh()"] });
        const o2 = c.box(150, 208, 150, 62, "viewModel.refresh()", { size: 11.5, lines: ["1 request"] });
        const a2 = c.box(330, 208, 160, 62, "setMovies()", { tone: "green", lines: ["the same adapter,", "new list"] });
        const s2 = c.box(520, 208, 180, 62, "setRefreshing(false)", { tone: "green", size: 11.5, lines: ["spinner stops;", "pull again any time"] });
        c.arrow(p2.right, o2.left);
        c.arrow(o2.right, a2.left);
        c.arrow(a2.right, s2.left, { color: GREEN });
        c.para(20, 302, "Counted with log lines on a local copy, after patching the two crashes so the list could load at all.", { width: 680, size: 11, fill: MUTED });
      },
    },

    "scale-types": {
      alt: "What the two scale types do to a 2:3 poster, drawn with a circle standing in for the artwork. TMDB's w500 poster is 500 by 750 pixels. fitXY fills the 512 by 550 pixel card exactly, so the circle becomes an ellipse 1.4 times as wide as it is tall; in landscape, with two columns, the card is 1142 by 550 and the circle is 3.1 times as wide as tall. centerCrop scales the poster to the card's width, 512 by 768, keeps the shape, and cuts the top and bottom 14 percent each, which the card doesn't show.",
      draw(c) {
        c.size(720, 330).title("fitXY changes the shape; centerCrop trims the edges");
        // the poster, 500 × 750 px drawn at 1/5
        c.rect(40, 70, 100, 150, { tone: "raised", rx: 4 });
        c.circle(90, 145, 30, { tone: "amber" });
        // fitXY, portrait card 512 × 550
        c.rect(180, 90, 102, 110, { tone: "raised", rx: 4 });
        ellipse(c, 231, 145, 30.7, 22);
        // fitXY, landscape card 1142 × 550 (the original's two columns)
        c.rect(312, 90, 228, 110, { tone: "raised", rx: 4 });
        ellipse(c, 426, 145, 68.5, 22);
        // centerCrop, portrait card: the scaled poster is 512 × 768; only the middle 550 px show
        c.rect(580, 68, 102, 154, { tone: "plain", rx: 4, dash: "5 4" });
        c.rect(580, 90, 102, 110, { tone: "green", rx: 4 });
        c.circle(631, 145, 30.7, { tone: "amber" });
        c.text(90, 244, "the poster", { size: 12, weight: 700, anchor: "middle" });
        c.text(90, 260, "500 × 750 px, 2:3", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(231, 244, "fitXY", { size: 12, weight: 700, anchor: "middle", fill: RED });
        c.text(231, 260, "card 512 × 550", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(231, 276, "1.4× too wide", { size: 11, fill: RED, anchor: "middle" });
        c.text(426, 244, "fitXY, landscape", { size: 12, weight: 700, anchor: "middle", fill: RED });
        c.text(426, 260, "card 1142 × 550", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(426, 276, "3.1× too wide", { size: 11, fill: RED, anchor: "middle" });
        c.text(631, 244, "centerCrop", { size: 12, weight: 700, anchor: "middle", fill: GREEN });
        c.text(631, 260, "same shape; top and", { size: 11, fill: MUTED, anchor: "middle" });
        c.text(631, 276, "bottom 14% cut", { size: 11, fill: MUTED, anchor: "middle" });
        c.para(20, 308, "A circle stands in for the artwork. Sizes are the emulator's, in pixels, drawn at one fifth.", { width: 680, size: 11, fill: MUTED });
      },
    },
  },
};

export default post;
