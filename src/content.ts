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
  ...story("first-date"),
  {
    title: "Before you",
    text: "Before you, my days were busy but quiet. I had plans and goals, but I did not know something was missing. Then you arrived, and the quiet turned into music.",
  },
  ...story("the-day-we-met"),
  {
    title: "Our first talks",
    text: "I remember wanting every conversation to last a little longer. One more message, one more laugh, one more minute. Somehow it was never enough.",
  },
  {
    title: "When I knew",
    text: "There was no thunder and no loud music. Just you, being yourself, and my heart saying softly: this one. This is the person I want to keep.",
  },
  {
    title: "The day we became us",
    date: "Write the date here",
    photo: "2.jpg",
    text: "My best friend became my favourite love.",
  },
  {
    title: "Little things I love",
    text: "Your smile. Your voice when you are sleepy. How you care without making noise about it. How you make a bad day feel small.",
  },
  {
    title: "On hard days",
    text: "We will not always agree, and life will not always be easy. But I will choose to listen, to stay, and to hold your hand until we find our way again.",
  },
  {
    title: "Us",
    photo: "3.jpg",
    text: "My favourite place is right next to you.",
  },
  {
    title: "To be continued…",
    text: "This book ends here, but we don't. I want more mornings, more adventures, more of your laugh. Will you keep writing this story with me? I love you ❤",
  },
];