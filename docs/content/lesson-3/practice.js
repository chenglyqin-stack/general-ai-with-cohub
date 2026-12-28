// លំហាត់មេរៀនទី 3 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(3).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "កែអត្ថបទ 1 ហើយថតរូប 1", blocks: [
      { type: "prompt", text: "ហាងយើងខ្ញុំមានសេចក្ដីសោមនស្សរីករាយ សូមប្រកាសជូនអតិថិជនជាទីគោរព អំពីការបញ្ចុះតម្លៃចំនួន 20% ចាប់ពីថ្ងៃនេះតទៅ។", copy: "Copy អត្ថបទ" },
      { type: "links", items: [["ChatGPT", "https://chatgpt.com"], ["Gemini", "https://gemini.google.com"], ["Claude", "https://claude.ai"]] },
      { type: "ticks", items: [
        ["a0", "<b>ដាក់អត្ថបទរឹងនេះ</b>ចូល ChatGPT ឬ Claude"],
        ["a1", "<b>កែ 2 ដង</b>«ខ្លីជាងនេះ» «រាក់ទាក់ជាងនេះ»"],
        ["a2", "<b>អានឮៗ</b>ស្ដាប់ទៅដូចមនុស្សនិយាយទេ?"],
        ["a3", "<b>ថតរូបអក្សរចិន ឬអង់គ្លេស 1</b>ដាក់ចូល ChatGPT ឬ Gemini ហើយសួរថា «នេះនិយាយពីអ្វី?»"],
      ] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["ចម្លើយវែងពេក។ ធ្វើម៉េច?", ["បិទចោល ហើយចាប់ផ្ដើមថ្មី", "ប្រាប់វាថា «ឲ្យខ្លីជាងនេះ»"], 1, "សួរបន្តបាន មិនបាច់ចាប់ផ្ដើមថ្មីទេ។"],
        ["មួយណាស្ដាប់ទៅដូចខ្មែរនិយាយ?", ["សូមឲ្យបងមានថ្ងៃល្អណា!", "សូមទទួលយកថ្ងៃល្អ"], 0, "មួយទៀតបកប្រែត្រង់ពេក ខ្មែរមិននិយាយបែបនេះទេ។"],
        ["ទិញឆ្នាំងអគ្គិសនីមក មានតែអក្សរចិន។ ធ្វើម៉េច?", ["ទាយខ្លួនឯង", "ចុចប៊ូតុងទាំងអស់", "ថតរូប ហើយសួរ AI ជាភាសាខ្មែរ"], 2, "ថតឲ្យច្បាស់ ហើយសួរថា ប៊ូតុងណាប្រើធ្វើអ្វី។"],
      ] },
    ] },
  ],
};
