// លំហាត់មេរៀនទី 2 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(2).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "សរសេរ Prompt 1 សម្រាប់ការងាររបស់អ្នក", blocks: [
      { type: "ticks", items: [
        ["a0", "<b>ជ្រើសការងារ 1</b>ដែលអ្នកធ្វើរាល់សប្ដាហ៍"],
        ["a1", "<b>សរសេរ 5 យ៉ាង</b>អ្នកជាអ្នកណា ចង់បានអ្វី សម្រាប់អ្នកណា ចំណុចត្រូវចាំ និងចេញមកបែបណា"],
        ["a2", "<b>ផ្ញើ ហើយអាន</b>ខ្វះអ្វី បន្ថែមអានោះ"],
        ["a3", "<b>ទុកក្នុង Notes</b>យកមកប្រើម្ដងទៀត"],
      ] },
      { type: "text", key: "note", label: "Prompt របស់ខ្ញុំ" },
      { type: "links", items: [["ChatGPT", "https://chatgpt.com"], ["Gemini", "https://gemini.google.com"], ["Claude", "https://claude.ai"]] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["Prompt មួយណាច្បាស់ជាង?", ["សរសេរអំពីសាប៊ូ", "ខ្ញុំលក់សាប៊ូនៅភ្នំពេញ។ សូមសរសេរ Post ខ្លី 1 សម្រាប់ម្ដាយវ័យក្មេង"], 1, "វាប្រាប់ថាអ្នកជាអ្នកណា ចង់បានអ្វី និងសម្រាប់អ្នកណា។"],
        ["មិនដឹងត្រូវប្រាប់ AI អ្វីខ្លះ។ ធ្វើម៉េច?", ["ឲ្យវាសួរយើងសិន", "សរសេរតែ 1 ពាក្យ", "ឈប់ប្រើ"], 0, "ប្រាប់វាថា «សូមសួរខ្ញុំ 3 សំណួរសិន»។"],
        ["ចង់បានចម្លើយត្រឹម 2 ប្រយោគ។ ត្រូវប្រាប់ក្នុងផ្នែកណា?", ["អ្នកជាអ្នកណា", "សម្រាប់អ្នកណា", "ចេញមកបែបណា"], 2, "ផ្នែកនេះប្រាប់ថា ចង់បានវែងប៉ុនណា និងជារាងអ្វី។"],
      ] },
    ] },
  ],
};
