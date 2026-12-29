import { PageFlip } from "page-flip";
import "@fontsource/great-vibes";
import "@fontsource/caveat";
import "./style.css";
import { SECRET, COVER_TITLE, PAGES, type Page } from "./content";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const clean = (s: string) => s.trim().toLowerCase();

const heartbeat = `<svg viewBox="0 0 300 70" aria-hidden="true">
  <path d="M0 50H30l6-10 6 18 7-42 8 44 5-10H112l6-12 6 22 7-30 7 20h12
  C128 30 122 8 140 8q10 0 10 12 0-12 10-12c18 0 12 22-10 42h60l6-12 6 22 8-48 8 48 5-10h57"/>
</svg>`;

function cover(front: boolean): string {
  return `<div class="page cover" data-density="hard">
    ${front ? `${heartbeat}<h2>${COVER_TITLE}</h2>` : `<h2>forever ❤</h2>`}
  </div>`;
}

function inner(page: Page | undefined, i: number): string {
  if (!page) return `<div class="page paper"></div>`;
  const { title, date, photo, text } = page;
  return `<div class="page paper"><div class="sheet">
    <h3>${title}</h3>
    ${date ? `<small>${date}</small>` : ""}
    ${photo ? `<figure><img src="${import.meta.env.BASE_URL}photos/${photo}" alt="${title}"
      onerror="this.parentElement.textContent='Add public/photos/${photo}'"></figure>` : ""}
    ${text ? `<p>${text}</p>` : ""}
    <footer>${i + 1}</footer>
  </div></div>`;
}

function openBook() {
  const book = $("book");
  // inner pages must be an even number so the back cover closes properly
  const count = PAGES.length + (PAGES.length % 2);
  book.innerHTML =
    cover(true) +
    Array.from({ length: count }, (_, i) => inner(PAGES[i], i)).join("") +
    cover(false);

  const flip = new PageFlip(book, {
    width: 400,
    height: 570,
    size: "stretch",
    minWidth: 280,
    maxWidth: 440,
    minHeight: 399,
    maxHeight: 627,
    showCover: true,
    maxShadowOpacity: 0.4,
    flippingTime: 900,
    mobileScrollSupport: false,
  });
  flip.loadFromHTML(book.querySelectorAll<HTMLElement>(".page"));

  // keep the closed notebook in the middle of the screen
  const center = () => {
    const i = flip.getCurrentPageIndex();
    const wide = String(flip.getOrientation()) === "landscape";
    const shift = !wide ? 0 : i === 0 ? -25 : i >= flip.getPageCount() - 1 ? 25 : 0;
    book.style.transform = `translateX(${shift}%)`;
  };
  flip.on("flip", center);
  flip.on("changeOrientation", center);
  center();

  $("prev").onclick = () => flip.flipPrev();
  $("next").onclick = () => flip.flipNext();
  addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") flip.flipNext();
    if (e.key === "ArrowLeft") flip.flipPrev();
  });
}

$<HTMLFormElement>("lock").addEventListener("submit", (e) => {
  e.preventDefault();
  const ok =
    clean($<HTMLInputElement>("her").value) === clean(SECRET.her) &&
    clean($<HTMLInputElement>("me").value) === clean(SECRET.me);

  if (!ok) {
    $("error").textContent = "Hmm… that's not us. Try again.";
    return;
  }
  $("lock").hidden = true;
  $("scene").hidden = false;
  openBook();
});