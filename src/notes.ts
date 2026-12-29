// Sticky notes: shows them on the pages, and gives you an editor while developing
import saved from "./notes.json";
import "./notes.css";

type Note = { page: number; x: number; y: number; color: string; tilt: number; text: string };

const notes: Note[] = saved;

// light, bright and vintage colours
const COLORS = [
  "#f9a8b8", "#aee1f5", "#c5ecb4", "#fde98a", "#d9c8f2",
  "#ff6fae", "#ffb347", "#c8f04a", "#5fd4c4",
  "#b9c4b4", "#e6cbb8", "#d8c3a5",
];

// open http://localhost:5173/?edit to add notes
export const editing = import.meta.env.DEV && new URLSearchParams(location.search).has("edit");

const random = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

let selected: Note | null = null;
let placing = false;

function createNote(note: Note): HTMLElement {
  const el = document.createElement("div");
  el.className = "note";
  const words = document.createElement("span");
  el.append(words);
  const paint = () => {
    words.textContent = note.text; // textContent keeps typed text as plain text
    el.style.left = `${note.x}%`;
    el.style.top = `${note.y}%`;
    el.style.background = note.color;
    el.style.rotate = `${note.tilt}deg`;
  };
  paint();
  el.addEventListener("repaint", paint);
  return el;
}

// keep a note inside its page
const clamp = (v: number, max: number) => Math.round(Math.min(Math.max(v, 0), max));

function makeEditable(el: HTMLElement, note: Note, select: (n: Note, el: HTMLElement) => void) {
  el.addEventListener("pointerdown", (e) => {
    e.stopPropagation(); // don't turn the page
    el.setPointerCapture(e.pointerId);
    select(note, el);
    const page = el.parentElement!.getBoundingClientRect();
    const from = { x: e.clientX, y: e.clientY, nx: note.x, ny: note.y };
    el.onpointermove = (m) => {
      note.x = clamp(from.nx + ((m.clientX - from.x) / page.width) * 100, 60);
      note.y = clamp(from.ny + ((m.clientY - from.y) / page.height) * 100, 70);
      el.dispatchEvent(new Event("repaint"));
    };
    el.onpointerup = el.onpointercancel = () => (el.onpointermove = null);
  });
}

// Every page is laid out at one size, then shrunk or grown to fit the screen.
// So words, photos and notes keep the same places on phones and laptops.
const PAGE_WIDTH = 400;

function scalePages(book: HTMLElement, pages: NodeListOf<HTMLElement>) {
  const observer = new ResizeObserver((entries) => {
    const width = entries.find((e) => e.contentRect.width > 0)?.contentRect.width;
    if (width) book.style.setProperty("--scale", String(width / PAGE_WIDTH));
  });
  pages.forEach((page) => {
    const canvas = document.createElement("div");
    canvas.className = "canvas";
    canvas.append(...page.childNodes);
    page.append(canvas);
    observer.observe(page);
  });
}

async function save() {
  const res = await fetch("/save-notes", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(notes),
  });
  return res.ok ? "Saved to src/notes.json ✔" : "Could not save.";
}

// the small × on each note while editing
function addDeleteButton(el: HTMLElement, remove: () => void) {
  const button = document.createElement("button");
  button.className = "remove";
  button.textContent = "×";
  button.title = "Delete this note";
  button.addEventListener("pointerdown", (e) => e.stopPropagation());
  button.addEventListener("click", remove);
  el.append(button);
}

export function addNotes(book: HTMLElement) {
  const pages = book.querySelectorAll<HTMLElement>("[data-page]");
  const panel = editing ? createPanel() : null;
  scalePages(book, pages);

  const show = (note: Note) => {
    const el = createNote(note);
    pages[note.page]?.querySelector(".canvas")!.append(el);
    if (panel) {
      makeEditable(el, note, panel.select);
      addDeleteButton(el, () => panel.remove(note, el));
    }
    return el;
  };
  notes.forEach(show);
  if (!panel) return;

  // after pressing "Add note", the next tap on a page places it there
  pages.forEach((page) => {
    page.addEventListener("pointerdown", (e) => {
      if (!placing) return;
      e.stopPropagation();
      placing = false;
      const box = page.getBoundingClientRect();
      const note: Note = {
        page: Number(page.dataset.page),
        x: clamp(((e.clientX - box.left) / box.width) * 100 - 20, 60),
        y: clamp(((e.clientY - box.top) / box.height) * 100 - 12, 70),
        color: panel.color() ?? random(COLORS),
        tilt: Math.round(Math.random() * 12 - 6),
        text: panel.text() || "I love you ❤",
      };
      notes.push(note);
      panel.select(note, show(note));
    });
  });
}

function createPanel() {
  const panel = document.createElement("div");
  panel.className = "editor";
  panel.innerHTML = `
    <textarea rows="3" maxlength="90" placeholder="Write your note…"></textarea>
    <div class="swatches">
      <button data-color="" title="Random colour">?</button>
      ${COLORS.map((c) => `<button data-color="${c}" style="background:${c}" title="${c}"></button>`).join("")}
    </div>
    <div class="actions">
      <button data-do="add">Add note</button>
      <button data-do="delete">Delete</button>
      <button data-do="save">Save</button>
    </div>
    <p>Press "Add note", then tap the paper.</p>`;
  document.body.append(panel);

  // typing and clicking in the panel must not turn pages
  for (const type of ["pointerdown", "pointerup", "wheel", "keydown"]) {
    panel.addEventListener(type, (e) => e.stopPropagation());
  }

  const input = panel.querySelector("textarea")!;
  const status = panel.querySelector("p")!;
  let color: string | null = null;
  let element: HTMLElement | null = null;

  const unselect = () => {
    element?.classList.remove("selected");
    selected = element = null;
  };

  // delete a note and save straight away
  const remove = async (note: Note, el: HTMLElement) => {
    notes.splice(notes.indexOf(note), 1);
    el.remove();
    if (selected === note) {
      unselect();
      input.value = "";
    }
    status.textContent = await save();
  };

  input.oninput = () => {
    if (!selected) return;
    selected.text = input.value;
    element!.dispatchEvent(new Event("repaint"));
  };

  panel.onclick = async (e) => {
    const button = (e.target as HTMLElement).closest("button");
    if (!button) return;

    if (button.dataset.color !== undefined) {
      color = button.dataset.color || null;
      panel.querySelectorAll("[data-color]").forEach((b) => b.classList.toggle("on", b === button));
      if (selected) {
        selected.color = color ?? random(COLORS);
        element!.dispatchEvent(new Event("repaint"));
      }
    }
    if (button.dataset.do === "add") {
      if (selected) input.value = ""; // start a fresh note
      unselect();
      placing = true;
      status.textContent = "Now tap the paper where you want it.";
    }
    if (button.dataset.do === "delete" && selected) await remove(selected, element!);
    if (button.dataset.do === "save") status.textContent = await save();
  };

  return {
    remove,
    text: () => input.value.trim(),
    color: () => color,
    select(note: Note, el: HTMLElement) {
      unselect();
      selected = note;
      element = el;
      el.classList.add("selected");
      input.value = note.text;
      status.textContent = "Drag to move it. Type to change it.";
    },
  };
}