// លំហាត់មេរៀនទី 8 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(8).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "បង្កើតអ្នកជួយការងាររបស់អ្នក", blocks: [
      { type: "text", key: "note", label: "4 រឿងរបស់ខ្ញុំ៖ លក់អ្វី ដឹកជញ្ជូន និយាយបែបណា មិនដឹងធ្វើអ្វី" },
      { type: "ticks", items: [
        ["a0", "<b>សរសេរ 4 រឿង</b>ក្នុងប្រអប់ខាងលើ ឬ Notes"],
        ["a1", "<b>បង្កើត Project</b>ក្នុង Claude ហើយបិទភ្ជាប់ 4 រឿងនោះ"],
        ["a2", "<b>ដាក់ចម្លើយល្អ 3</b>ពីមេរៀនទី 3"],
        ["a3", "<b>សួរដូចអតិថិជន 5 ដង</b>ខុសត្រង់ណា កែត្រង់នោះ"],
      ] },
      { type: "links", items: [["Claude", "https://claude.ai"]] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["អតិថិជនសួររឿងដែលអ្នកជួយមិនដឹង។ វាគួរឆ្លើយបែបណា?", ["ទាយចម្លើយ", "«សុំសួរម្ចាស់ហាងសិន»"], 1, "បង្រៀនវាទុកមុន កុំឲ្យវាទាយ។"],
        ["យកសំណួរអតិថិជនទៅឲ្យ AI។ លុបអ្វីចេញសិន?", ["ឈ្មោះ និងលេខទូរសព្ទ", "សំណួរ"], 0, "ឈ្មោះ និងលេខ ជារឿងឯកជនរបស់គេ។"],
        ["Claude សរសេរអ៊ីមែលតបរួចហើយ។ ធ្វើអ្វីមុនផ្ញើ?", ["ផ្ញើភ្លាម", "លុបចោល", "អាន ហើយកែសិន"], 2, "វាសរសេរ យើងអាន។"],
      ] },
    ] },
  ],
};
