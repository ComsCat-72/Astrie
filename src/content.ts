// ✏️ This is the only file you need to edit.

// The two secret names (capital letters and outer spaces are ignored)
export const SECRET = { her: "x", me: "y" };

export const COVER_TITLE = "Our love story";
export const COVER_PHOTO = "cover.jpeg"; // in public/photos/

export type Page = {
  title: string;
  text?: string;
  photo?: string | string[]; // one file name, or two: ["a.jpg", "b.jpg"]
  date?: string; // small label under the title
  //  photo?: string | string[]; // one file name, or two: ["a.jpg", "b.jpg"]
};

export const PAGES: Page[] = [
  {
    title: "To my favourite person",
    text: "<b>I made this little book so you can hold our story in your hands</b>, even through a screen. Turn slowly.",
    photo: ["cov.jpeg", "1.jpg", "2.jpg"]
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
  { 
    title: "Us", 
    photo: "3.jpg", 
    text: "My favourite picture of my favourite team." 
  },

  {
    title: "And one more thing…",
    text: "Our story has many empty pages left. I want to fill every one of them with you. I love you ❤",
  },
   {
    title: "For you",
    text: "Some love stories are written in big books. I made this small one, because every page of my life is better with you in it. Turn slowly, my love.",
  },
  {
    title: "Before you",
    text: "Before you, my days were busy but quiet. I had plans and goals, but I did not know something was missing. Then you arrived, and the quiet turned into music.",
  },
  {
    title: "The day we met",
    date: "Write the date here",
    photo: "1.jpg",
    text: "One ordinary day became the one I will always remember.",
  },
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
    text: "My favourite place is right next to you. and my favourite picture is of us together. I love you.",
  },
  {
    title: "To be continued…",
    text: "This book ends here, but we don't. I want more mornings, more adventures, more of your laugh. Will you keep writing this story with me? I love you ❤",
  },
  {
    title: "How so beautiful it is to love and be loved by you",
    text: "This book ends here, but we don't. I want more mornings, more adventures, more of your laugh. Will you keep writing this story with me? I love you ❤",
  },
];