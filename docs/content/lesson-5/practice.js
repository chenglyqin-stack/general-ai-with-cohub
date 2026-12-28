// លំហាត់មេរៀនទី 5 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(5).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "ឲ្យ AI ទាំង 3 ធ្វើការងារដូចគ្នា", blocks: [
      { type: "html", html: "<p>យកការងារ 3 នេះ ទៅសាកជាមួយ AI ទាំង 3 រួចឲ្យពិន្ទុ។ 1 ខ្សោយ 5 ល្អណាស់។</p>" },
      { type: "links", items: [["ChatGPT", "https://chatgpt.com"], ["Gemini", "https://gemini.google.com"], ["Claude", "https://claude.ai"]] },
      { type: "score", key: "s", report: "លំហាត់", of: ["ChatGPT", "Gemini", "Claude"], criteria: ["សរសេរ Post 1", "ឆ្លើយអតិថិជនថាថ្លៃ", "ឲ្យគំនិត 5"] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["កំពុងធ្វើការ តែ ChatGPT ប្រើអស់ចំនួន។ ធ្វើម៉េច?", ["យកការងារទៅធ្វើបន្តក្នុង AI ផ្សេង", "លុបគណនី", "ធ្វើពីដើមវិញទាំងអស់"], 0, "សុំឲ្យវាសង្ខេបទុក ហើយ Copy ទៅ AI មួយទៀត។"],
        ["ចង់ហាត់និយាយអង់គ្លេសជាមួយ AI។ ចុចអ្វី?", ["Download", "Voice ឬ Gemini Live"], 1, "និយាយផ្ទាល់មាត់បាន ដូចនិយាយជាមួយមនុស្ស។"],
        ["ឲ្យ AI ធ្វើជាគ្រូ។ ប្រាប់វាបែបណាល្អ?", ["ឲ្យប្រាប់ចម្លើយទាំងអស់ម្ដង", "សួរខ្ញុំម្ដង 1 សំណួរ ហើយរង់ចាំខ្ញុំឆ្លើយ"], 1, "ឆ្លើយខ្លួនឯងម្ដងៗ ទើបឆាប់ចេះ។"],
      ] },
    ] },
  ],
};
