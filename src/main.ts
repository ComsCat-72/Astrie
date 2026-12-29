// import { PageFlip } from "page-flip";
// import "@fontsource/great-vibes";
// import "@fontsource/caveat";
// import "./style.css";
// import { addDecor } from "./decor";
// import { SECRET, COVER_TITLE, COVER_PHOTO, PAGES, type Page } from "./content";

// const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
// const clean = (s: string) => s.trim().toLowerCase();

// const heartbeat = `<svg viewBox="0 0 300 70" aria-hidden="true">
//   <path d="M0 50H30l6-10 6 18 7-42 8 44 5-10H112l6-12 6 22 7-30 7 20h12
//   C128 30 122 8 140 8q10 0 10 12 0-12 10-12c18 0 12 22-10 42h60l6-12 6 22 8-48 8 48 5-10h57"/>
// </svg>`;

// function cover(front: boolean): string {
//   return `<div class="page cover" data-density="hard">
//     ${front ? `${heartbeat}${figure(COVER_PHOTO, "Us")}<h2>${COVER_TITLE}</h2>` : `<h2>forever Mi Love <br> Astrie</br> ❤</h2>`}
//   </div>`;
// }

// function figure(file: string, alt: string): string {
//   return `<figure><img src="${import.meta.env.BASE_URL}photos/${file}" alt="${alt}"
//     onerror="this.parentElement.textContent='Add public/photos/${file}'"></figure>`;
// }

// function inner(page: Page | undefined, i: number): string {
//   if (!page) return `<div class="page paper"></div>`;
//   const { title, date, photo, text } = page;
//   return `<div class="page paper"><div class="sheet">
//     <h3>${title}</h3>
//     ${date ? `<small>${date}</small>` : ""}
//     ${photo ? `<div class="photos">${[photo].flat().map((f) => figure(f, title)).join("")}</div>` : ""}
//     ${text ? `<p>${text}</p>` : ""}
//     <footer>${i + 1}</footer>
//   </div></div>`;
// }

// // scroll, swipe (any direction), drag or tap to turn one page at a time
// function turnByScrolling(flip: PageFlip) {
//   let readyAt = 0;
//   const turn = (forward: boolean) => {
//     if (Date.now() < readyAt) return;
//     readyAt = Date.now() + 1000; // wait for the animation to finish
//     if (forward) flip.flipNext();
//     else flip.flipPrev();
//   };

//   addEventListener("wheel", (e) => {
//     const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
//     if (Math.abs(d) > 10) turn(d > 0);
//   }, { passive: true });

//   let start: { x: number; y: number } | null = null;
//   addEventListener("pointerdown", (e) => {
//     start = { x: e.clientX, y: e.clientY };
//   });
//   addEventListener("pointercancel", () => (start = null));
//   addEventListener("pointerup", (e) => {
//     if (!start) return;
//     const dx = start.x - e.clientX;
//     const dy = start.y - e.clientY;
//     start = null;
//     const swipe = Math.abs(dx) > Math.abs(dy) ? dx : dy; // left or up = next
//     if (Math.abs(swipe) > 30) turn(swipe > 0);
//     else turn(e.clientX > innerWidth * 0.35); // tap: left side goes back
//   });
// }

// function openBook() {
//   const book = $("book");
//   // inner pages must be an even number so the back cover closes properly
//   const count = PAGES.length + (PAGES.length % 2);
//   book.innerHTML =
//     cover(true) +
//     Array.from({ length: count }, (_, i) => inner(PAGES[i], i)).join("") +
//     cover(false);

//   const flip = new PageFlip(book, {
//     width: 400,
//     height: 570,
//     size: "stretch",
//     minWidth: 280,
//     maxWidth: 440,
//     minHeight: 399,
//     maxHeight: 627,
//     showCover: true,
//     maxShadowOpacity: 0.4,
//     flippingTime: 900,
//     mobileScrollSupport: false,
//     useMouseEvents: false, // we handle touch and mouse ourselves
//   });
//   flip.loadFromHTML(book.querySelectorAll<HTMLElement>(".page"));

//   // keep the closed notebook in the middle of the screen
//   const center = () => {
//     const i = flip.getCurrentPageIndex();
//     const wide = String(flip.getOrientation()) === "landscape";
//     const shift = !wide ? 0 : i === 0 ? -25 : i >= flip.getPageCount() - 1 ? 25 : 0;
//     book.style.transform = `translateX(${shift}%)`;
//   };
//   flip.on("flip", center);
//   flip.on("changeOrientation", center);
//   center();

//   addEventListener("keydown", (e) => {
//     if (e.key === "ArrowRight") flip.flipNext();
//     if (e.key === "ArrowLeft") flip.flipPrev();
//   });
//   turnByScrolling(flip);
// }

// addDecor();

// $<HTMLFormElement>("lock").addEventListener("submit", (e) => {
//   e.preventDefault();
//   const ok =
//     clean($<HTMLInputElement>("her").value) === clean(SECRET.her) &&
//     clean($<HTMLInputElement>("me").value) === clean(SECRET.me);

//   if (!ok) {
//     $("error").textContent = "Hmm… that's not us. Hit the Road Dude.";
//     return;
//   }
//   $("lock").hidden = true;
//   $("scene").hidden = false;
//   openBook();
// });

import { PageFlip } from "page-flip";
import "@fontsource/great-vibes";
import "@fontsource/caveat";
import "./style.css";
import { addDecor } from "./decor";
import { addNotes, editing } from "./notes";
import { SECRET, COVER_TITLE, COVER_PHOTO, PAGES, type Page } from "./content";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const clean = (s: string) => s.trim().toLowerCase();

const heartbeat = `<svg viewBox="0 0 300 70" aria-hidden="true">
  <path d="M0 50H30l6-10 6 18 7-42 8 44 5-10H112l6-12 6 22 7-30 7 20h12
  C128 30 122 8 140 8q10 0 10 12 0-12 10-12c18 0 12 22-10 42h60l6-12 6 22 8-48 8 48 5-10h57"/>
</svg>`;

function cover(front: boolean): string {
  return `<div class="page cover" data-density="hard">
    ${front ? `${heartbeat}${figure(COVER_PHOTO, "Us")}<h2>${COVER_TITLE}</h2>` : `<h2>forever ❤</h2>`}
  </div>`;
}

function figure(file: string, alt: string): string {
  return `<figure><img src="${import.meta.env.BASE_URL}photos/${file}" alt="${alt}"
    onerror="this.parentElement.textContent='Add public/photos/${file}'"></figure>`;
}

function inner(page: Page | undefined, i: number): string {
  if (!page) return `<div class="page paper" data-page="${i}"></div>`;
  const { title, date, photo, text } = page;
  return `<div class="page paper" data-page="${i}"><div class="sheet">
    <h3>${title}</h3>
    ${date ? `<small>${date}</small>` : ""}
    ${photo ? `<div class="photos">${[photo].flat().map((f) => figure(f, title)).join("")}</div>` : ""}
    ${text ? `<p>${text}</p>` : ""}
    <footer>${i + 1}</footer>
  </div></div>`;
}

// scroll, swipe (any direction), drag or tap to turn one page at a time
function turnByScrolling(flip: PageFlip) {
  let readyAt = 0;
  const turn = (forward: boolean) => {
    if (Date.now() < readyAt) return;
    readyAt = Date.now() + 1000; // wait for the animation to finish
    if (forward) flip.flipNext();
    else flip.flipPrev();
  };

  addEventListener("wheel", (e) => {
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) > 10) turn(d > 0);
  }, { passive: true });

  let start: { x: number; y: number } | null = null;
  addEventListener("pointerdown", (e) => {
    start = { x: e.clientX, y: e.clientY };
  });
  addEventListener("pointercancel", () => (start = null));
  addEventListener("pointerup", (e) => {
    if (!start) return;
    const dx = start.x - e.clientX;
    const dy = start.y - e.clientY;
    start = null;
    const swipe = Math.abs(dx) > Math.abs(dy) ? dx : dy; // left or up = next
    if (Math.abs(swipe) > 30) turn(swipe > 0);
    else turn(e.clientX > innerWidth * 0.35); // tap: left side goes back
  });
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
    useMouseEvents: false, // we handle touch and mouse ourselves
  });
  flip.loadFromHTML(book.querySelectorAll<HTMLElement>(".page"));
  addNotes(book);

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

  addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") flip.flipNext();
    if (e.key === "ArrowLeft") flip.flipPrev();
  });
  turnByScrolling(flip);
}

addDecor();

function unlock() {
  $("lock").hidden = true;
  $("scene").hidden = false;
  openBook();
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
  unlock();
});

// while editing on your computer, skip the lock screen
if (editing) unlock();