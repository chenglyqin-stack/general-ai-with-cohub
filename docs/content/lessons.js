// បញ្ជីមេរៀន — the list of lessons. To add one: add a line here, create
// content/lesson-N/slides.js and load it in index.html.
const COHUB = {
  lessons: [
    { n: 1, title: "ស្គាល់ AI ហើយបើកគណនីទាំង 3", worksheet: "content/lesson-1/worksheet.pdf" },
    { n: 2, title: "សរសេរ Prompt ឲ្យ AI យល់ភ្លាម" },
    { n: 3, title: "សួរបន្ត និងកែ ឲ្យប្រើបានពិត" },
    { n: 4, title: "រកព័ត៌មានជាមួយ AI ហើយឆែក" },
    { n: 5, title: "មាន AI 3 ប្រើមួយណា?" },
    { n: 6, title: "ឲ្យ AI ធ្វើឯកសារ តារាង និងស្លាយ" },
    { n: 7, title: "បង្កើតរូបភាព និងវីដេអូជាមួយ AI" },
    { n: 8, title: "បង្កើតអ្នកជួយការងារ ផ្ទាល់ខ្លួន" },
    { n: 9, title: "Post 1 សប្ដាហ៍ និងវីដេអូខ្លី" },
    { n: 10, title: "ឲ្យ AI ទាំង 3 ធ្វើការជាមួយគ្នា" },
    { n: 11, title: "ធ្វើសំឡេងខ្មែរ ដោយ AI" },
  ],
  lesson(n) { return this.lessons.find(l => l.n === n); },
  words: [],
};
