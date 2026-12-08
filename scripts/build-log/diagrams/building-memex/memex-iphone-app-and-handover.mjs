// Diagrams for content/blog/memex-iphone-app-and-handover.mdx (Building Memex, part 4).
// Drawn from the memex repo (app/) and the session log.
//   node scripts/build-log/draw.mjs memex-iphone-app-and-handover
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "memex-iphone-app-and-handover",
  diagrams: {
    "publish-fix": {
      alt: "Publishing an update, before and after. Before: eas update with --environment production, which SDK 55 and later require, builds from the EAS environment and does not read the local app/.env. The uploaded bundle held neither exact value and still had two references to the EXPO_PUBLIC_SUPABASE names, so the app on the phone said it had no Supabase settings. After: npm run publish-update reads app/.env, refuses to publish without both values, passes the EXPO_PUBLIC values to the build, then opens the uploaded Hermes bundle and checks that it contains both exact values, without printing them. The check reported both present.",
      draw(c) {
        c.size(720, 330).title("Getting the Supabase settings into an update", "check the bytes that shipped, not the names in the source");
        c.text(10, 72, "Before", { size: 12, weight: 700 });
        const a = c.box(10, 82, 200, 70, "eas update", { size: 12, tone: "plain", mono: true, lines: ["--environment production"] });
        const b = c.box(250, 82, 210, 70, "the uploaded bundle", { size: 12, tone: "red", lines: ["exact URL: no · exact key: no", "EXPO_PUBLIC_ names left: 2"] });
        const d = c.box(500, 82, 210, 70, "on the phone", { size: 12, tone: "red", lines: ["\"no Supabase settings yet\""] });
        c.arrow(a.right, b.left, { color: RED });
        c.arrow(b.right, d.left, { color: RED });
        c.text(10, 190, "After", { size: 12, weight: 700 });
        const e = c.box(10, 200, 200, 90, "npm run publish-update", { size: 11.5, tone: "plain", lines: ["reads app/.env", "refuses if a value is empty", "passes EXPO_PUBLIC_* in"] });
        const f = c.box(250, 200, 210, 90, "the uploaded bundle", { size: 12, tone: "green", lines: ["exact URL: yes · exact key: yes", "checked by the script,", "values never printed"] });
        const g = c.box(500, 200, 210, 90, "on the phone", { size: 12, tone: "green", lines: ["Sign in, then Today"] });
        c.arrow(e.right, f.left, { color: GREEN });
        c.arrow(f.right, g.left, { color: GREEN });
        c.para(10, 316, "A search for the EXPO_PUBLIC_ names finds them in the broken bundle too. Only comparing the exact values told the two apart.", { width: 700, size: 10.5, fill: MUTED });
      },
    },

    "entitlement-order": {
      alt: "Removing the push entitlement. A free Apple Personal Team cannot sign an app with the Push Notifications capability, and expo-notifications adds aps-environment to the entitlements. First try: the removal plugin listed after expo-notifications in app.config.ts; npx expo config --type introspect still showed aps-environment development. Second try: the removal plugin listed before expo-notifications; introspect showed an empty entitlements object. Entitlement mods run in the reverse of the listed order, so the plugin listed first runs last.",
      draw(c) {
        c.size(720, 250).title("A plugin that runs last must be listed first", "checked with npx expo config --type introspect");
        c.text(10, 72, "Listed after expo-notifications", { size: 12, weight: 700 });
        c.box(10, 82, 330, 96, "", { tone: "red" });
        c.text(24, 108, "plugins: [ …, expo-notifications,", { size: 11.5, mono: true });
        c.text(24, 128, "           withoutPushEntitlement ]", { size: 11.5, mono: true });
        c.text(24, 160, "→ {\"aps-environment\":\"development\"}", { size: 11.5, mono: true, fill: RED });
        c.text(380, 72, "Listed before it", { size: 12, weight: 700 });
        c.box(380, 82, 330, 96, "", { tone: "green" });
        c.text(394, 108, "plugins: [ …, withoutPushEntitlement,", { size: 11.5, mono: true });
        c.text(394, 128, "           expo-notifications ]", { size: 11.5, mono: true });
        c.text(394, 160, "→ {}", { size: 11.5, mono: true, fill: GREEN });
        c.arrow([340, 130], [380, 130], { color: GREEN });
        c.para(10, 214, "Why it matters: a free Personal Team cannot sign the Push Notifications capability. Memex's reminder is a local notification scheduled on the phone, so it needs no entitlement and no push server.", { width: 700, size: 11, fill: MUTED });
      },
    },

    "memex-view": {
      alt: "How Memex view works. The Reader loads the original page from the publisher, so the visit and the images are theirs. Once it has loaded, the app injects Mozilla's Readability, vendored as a string, into that page. If Readability finds less than 800 characters of article text, a teaser, a login wall or a page it cannot handle, the original stays and the app shows a note. Otherwise the script removes scripts, forms, event handlers, style, class and id attributes and javascript links, writes a new page in the app's colours with the site's name above the title and a credit line below, and runs the reading tracker again, so time and depth keep counting and depth now measures the article itself. The Aa button switches between the two, and the choice is kept per site. Nothing is sent anywhere.",
      draw(c) {
        c.size(720, 330).title("Memex view: the publisher's page, laid out on the phone", "nothing leaves the phone; the Aa button always shows the original");
        const a = c.box(10, 80, 180, 80, "Load the original", { size: 12, tone: "plain", lines: ["from the publisher's site", "(their visit, their images)"] });
        const b = c.box(230, 80, 180, 80, "Inject Readability", { size: 12, tone: "plain", lines: ["vendored, Apache-2.0", "runs inside the page"] });
        c.box(460, 60, 250, 70, "< 800 characters of text", { size: 12, tone: "amber", lines: ["keep the original, show a note"] });
        c.box(460, 150, 250, 110, "Write the themed page", { size: 12, tone: "green", lines: ["scripts, forms, handlers, styles,", "javascript: links removed", "site name above, credit below", "tracker runs again"] });
        c.arrow(a.right, b.left);
        c.arrow([410, 110], [460, 95], { color: MUTED });
        c.arrow([410, 130], [460, 200], { color: GREEN });
        c.box(10, 200, 400, 60, "Aa: Memex view ⇄ original, remembered per site", { size: 12, tone: "neutral", lines: ["new sites start in Memex view"] });
        c.para(10, 296, "Rules agreed before building it: personal use only, credit kept, publisher images load from their site, paywalls never bypassed, extracted text never leaves the phone.", { width: 700, size: 10.5, fill: MUTED });
      },
    },
  },
};

export default post;
