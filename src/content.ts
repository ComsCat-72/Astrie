// ✏️ This is the only file you need to edit.

// The two secret names (capital letters and outer spaces are ignored)
export const SECRET = { her: "sunshine", me: "comscat" };

export const COVER_TITLE = "Our love story";

export type Page = {
  title: string;
  text?: string;
  photo?: string; // file name inside public/photos/
  date?: string; // small label under the title
};

export const PAGES: Page[] = [
  {
    title: "To my favourite person",
    text: "I made this little book so you can hold our story in your hands, even through a screen. Turn slowly.",
  },
  {
    title: "The day we met",
    date: "Write the date here",
    photo: "1.jpg",
    text: "I did not know it yet, but my life was about to get much better.",
  },
  {
    title: "The day you became mine",
    date: "Write the date here",
    text: "The best yes I have ever heard.",
    photo: "2.jpg",
  },
  {
    title: "Things I love about you",
    text: "Your smile. The way you laugh. How you believe in me. How home feels wherever you are.",
  },
  { title: "Us", photo: "3.jpg", text: "My favourite picture of my favourite team." },
  {
    title: "And one more thing…",
    text: "Our story has many empty pages left. I want to fill every one of them with you. I love you ❤",
  },
];