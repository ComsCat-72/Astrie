// Turns each file in src/stories/ into as many notebook pages as it needs
import "@fontsource/caveat";
import "./stories.css";
import type { Page } from "./content";

const files = import.meta.glob<string>("./stories/*.txt", { query: "?raw", import: "default", eager: true });

const WIDTH = 336; // room for words on one page, in pixels
const LINES = 15; // lines that fit on one page
const PHOTO_LINES = 8; // space kept for the picture on the first page
const FONT = "20.8px Caveat";

// wait for the handwriting font, so we measure the real letter sizes
await document.fonts.load(FONT);
const pen = document.createElement("canvas").getContext("2d")!;

// break one paragraph into the lines it will take on the page
function wrap(paragraph: string, font = FONT): string[] {
  pen.font = font;
  const lines: string[] = [];
  let line = "";
  for (const word of paragraph.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && pen.measureText(next).width > WIDTH) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return [...lines, line];
}

const safe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function story(name: string): Page[] {
  const file = files[`./stories/${name}.txt`];
  if (!file) return [{ title: "Missing story", text: `Add src/stories/${name}.txt` }];

  // lines at the top like "# Title", "date: ..." and "photo: ..." describe the story
  const rows = file.replace(/\r/g, "").trim().split("\n");
  let title = "";
  let date = "";
  let photo: string[] = [];
  while (rows.length) {
    const row = rows[0].trim();
    if (row.startsWith("# ")) title = row.slice(2);
    else if (row.startsWith("date:")) date = row.slice(5).trim();
    else if (row.startsWith("photo:")) photo = row.slice(6).split(",").map((f) => f.trim());
    else if (row) break;
    rows.shift();
  }

  const pages: Page[] = [];
  let lines: string[] = [];
  // the first page also holds the title, date and picture
  const room = () => {
    if (pages.length) return LINES;
    const heading = wrap(title.toUpperCase(), "bold 25.6px Caveat").length + (date ? 1 : 0);
    return LINES - heading - (photo.length ? PHOTO_LINES : 0);
  };

  const turnPage = () => {
    const first = pages.length === 0;
    pages.push({
      title: first ? title : "",
      date: first && date ? date : undefined,
      photo: first && photo.length ? photo : undefined,
      text: `<span class="long">${safe(lines.join("\n").trim())}</span>`,
    });
    lines = [];
  };

  // a paragraph moves to the next page whole, so sentences are not cut apart
  for (const paragraph of rows.join("\n").split(/\n\s*\n/)) {
    const wrapped = wrap(paragraph.trim());
    const gap = lines.length ? [""] : [];
    if (lines.length && lines.length + gap.length + wrapped.length > room()) turnPage();
    else lines.push(...gap);
    for (const line of wrapped) {
      if (lines.length >= room()) turnPage();
      lines.push(line);
    }
  }
  if (lines.length) turnPage();
  // a story with a picture but no words still gets its page
  if (!pages.length) turnPage();
  return pages;
}