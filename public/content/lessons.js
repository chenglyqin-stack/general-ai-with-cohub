// បញ្ជីមេរៀន — the list of lessons. To add lesson 2: add a line here, create
// content/lesson-2/slides.js and practice.js, and load both in index.html.
const COHUB = {
  lessons: [
    { n: 1, title: "ស្គាល់ AI ហើយបើកគណនីទាំង 3", worksheet: "content/lesson-1/worksheet.pdf" },
  ],
  lesson(n) { return this.lessons.find(l => l.n === n); },
  words: [],
};
