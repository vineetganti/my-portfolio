// Diagrams for content/blog/android-contacts-manager.mdx (App Development, Android series part 6).
// They replace the Mermaid charts in the ContactsManagerApp readme, which this site does not render.
//   node scripts/build-log/draw.mjs android-contacts-manager
import { GREEN, MUTED, RED } from "../../../db-lab/canvas.mjs";

const post = {
  slug: "android-contacts-manager",
  diagrams: {
    layers: {
      alt: "The layers of the Contacts app. Two screens, AddNewContactActivity (the form) and MainActivity (the list, with swipe to delete), each talk only to their own MyViewModel. MyViewModel calls Repository, which runs writes on one background thread. Repository calls ContactDAO, whose SQL Room generates, and ContactDAO reads and writes contacts_db, a SQLite file. Reads come back as one LiveData list that ContactDAO hands up to MainActivity; Room re-runs the query whenever the table changes.",
      draw(c) {
        c.size(720, 320).title("Who talks to whom: the screens never touch the database");
        const form = c.box(20, 64, 160, 52, "AddNewContactActivity", { lines: ["the form"] });
        const list = c.box(20, 176, 160, 52, "MainActivity", { lines: ["the list, swipe to delete"] });
        const vm = c.box(214, 110, 104, 72, "MyViewModel", { lines: ["one per", "activity"] });
        const repo = c.box(344, 110, 104, 72, "Repository", { lines: ["writes on one", "background thread"] });
        const dao = c.box(474, 110, 104, 72, "ContactDAO", { tone: "cream", lines: ["Room generates", "the SQL"] });
        const db = c.box(604, 110, 100, 72, "contacts_db", { tone: "neutral", lines: ["SQLite file"] });
        c.arrow(form.right, [vm.x, vm.y + 20]);
        c.arrow(list.right, [vm.x, vm.y + 52]);
        c.arrow(vm.right, repo.left);
        c.arrow(repo.right, dao.left);
        c.arrow(dao.right, db.left, { both: true });
        c.route([dao.bottom, [dao.cx, 270], [list.cx, 270], [list.cx, list.y + list.h + 2]], {
          color: GREEN,
          label: "LiveData<List<Contacts>>",
          labelAt: [313, 270],
        });
        c.para(214, 296, "Room re-runs the SELECT whenever contacts_table changes, so the list updates itself after a save or a swipe.", { width: 490, size: 11 });
        c.flow("AddNewContactActivity", "MyViewModel", undefined, "request")
          .flow("MyViewModel", "Repository", undefined, "request")
          .flow("Repository", "ContactDAO", undefined, "request")
          .flow("ContactDAO", "contacts_db", undefined, "request")
          .flow("contacts_db", "ContactDAO", undefined, "data")
          .flow("ContactDAO", "MainActivity", "LiveData<List<Contacts>>", "data");
      },
    },

    "back-stack": {
      alt: "The back stack before and after the fix, top of the stack at the top. Before: tapping plus puts the form on top of the list. Saving calls startActivity, which puts a second list on top, so the stack is list, form, list. Pressing Back removes the new list and shows the old form, still filled in with Ada Lovelace; saving it again stores a second row. After the fix: tapping plus gives form on list, saving calls finish, which removes the form so only the list is left, and Back from the list leaves the app.",
      draw(c) {
        c.size(720, 350).title("Save used to start a second list; now it closes the form", "List = MainActivity, Form = AddNewContactActivity; the top of each stack is at the top");
        const base = 268;
        const card = (x, i, name, tone, lines = []) => c.box(x, base - (i + 1) * 48 + 4, 92, 44, name, { tone, size: 12, small: 9.5, lines });
        const panel = (x0, heading, color, columns, foot) => {
          c.text(x0, 86, heading, { size: 12.5, weight: 700, fill: color });
          columns.forEach(([action, stack], i) => {
            const x = x0 + i * 116;
            stack.forEach(([name, tone, lines], j) => card(x, stack.length - 1 - j, name, tone, lines));
            if (!stack.length) c.text(x + 46, base - 22, "app closed", { size: 11, fill: MUTED, anchor: "middle", italic: true });
            c.line([x, base + 6], [x + 92, base + 6], { color: MUTED });
            c.text(x + 46, base + 24, action, { size: 11.5, weight: 700, anchor: "middle" });
            if (i) c.arrow([x - 20, base + 20], [x - 4, base + 20]);
          });
          c.para(x0, base + 50, foot, { width: 330, size: 11, fill: color });
        };
        panel(20, "Before: Save calls startActivity()", RED, [
          ["tap +", [["Form", "raised"], ["List", "raised"]]],
          ["Save", [["List", "red", ["a second list"]], ["Form", "red", ["still filled in"]], ["List", "raised"]]],
          ["Back", [["Form", "red", ["the old form"]], ["List", "raised"]]],
        ], "Back shows the old form, still holding Ada Lovelace; saving it again stores the same contact as row 2.");
        c.line([358, 76], [358, 336], { dash: "4 4" });
        panel(376, "After: Save calls finish()", GREEN, [
          ["tap +", [["Form", "raised"], ["List", "raised"]]],
          ["Save", [["List", "green", ["the same list"]]]],
          ["Back", []],
        ], "Save goes back to the list that was already there; Back from it leaves the app.");
      },
    },

    "two-way-binding": {
      alt: "Two-way data binding in the add-contact form. The name field's text is bound with @={contact.name}, so each keystroke calls setName on one Contacts object. The Save button's handler reads the same object with getName. The original check only refused null. A field left untouched is null and was refused with the toast Fields cannot be empty. A field where x was typed and then deleted holds an empty string, which is not null, so the app saved a contact with a blank name. A field of spaces also passes a null check; the fix trims both fields and refuses empty strings.",
      draw(c) {
        c.size(720, 300).title("@={contact.name}: every keystroke writes into one object");
        const field = c.box(20, 64, 180, 64, "name field", { lines: ["EditText with", 'android:text="@={contact.name}"'] });
        const obj = c.box(266, 64, 180, 64, "contact", { tone: "cream", lines: ["one Contacts object,", "fields name and email"] });
        const save = c.box(512, 64, 188, 64, "Save button", { lines: ["onSubmitBtnClicked()", "checks getName() == null"] });
        c.arrow(field.right, obj.left, { label: "setName()", labelDy: -8 });
        c.arrow(obj.right, save.left, { label: "getName()", labelDy: -8 });
        c.text(20, 164, "What contact.name held when Save was tapped (original code):", { size: 12.5, weight: 700 });
        c.box(20, 178, 216, 74, "field never touched", { tone: "green", lines: ["name is null", 'toast: "Fields cannot be empty"'] });
        c.box(252, 178, 216, 74, "typed x, then deleted it", { tone: "red", lines: ['name is "" (not null)', "saved with a blank name"] });
        c.box(484, 178, 216, 74, "typed only spaces", { tone: "amber", lines: ["three spaces are not null either", "the fix trims, then refuses it"] });
        c.para(20, 278, "The first two were run on the emulator; the third is read from the code and was tested only after the fix.", { width: 680, size: 11 });
        c.flow("name field", "contact", "setName()", "data").flow("contact", "Save button", "getName()", "data");
      },
    },
  },
};

export default post;
