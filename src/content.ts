// ✏️ Your names, cover and pages
import { story } from "./stories";

// The two secret names (capital letters and outer spaces are ignored)
export const SECRET = { her: "a", me: "b" };

export const COVER_TITLE = "Cleopatra's Journal"; // on the cover
export const COVER_PHOTO = "cover.jpeg"; // in public/photos/

export type Page = {
  title: string;
  text?: string;
  photo?: string | string[]; // one file name, or two: ["a.jpg", "b.jpg"]
  date?: string; // small label under the title
};

export const PAGES: Page[] = [
  ...story("cover_page_story"),
  ...story("the-day-we-met"),
  ...story("first-visit"),
  ...story("stalking"),
  ...story("oneNecklace"),
  ...story("first-nude"),
  ...story("universe"),
  ...story("Her"),
  ...story("mirror"),
  ...story("myname"),
  ...story("ourcalls"),
  ...story("wifey"),
  ...story("2ndjanuary"),

  // {
  //   title: "The day we became us",
  //   date: "Write the date here",
  //   photo: "2.jpg",
  //   text: "My best friend became my favourite love.",
  // },

];