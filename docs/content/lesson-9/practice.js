// លំហាត់មេរៀនទី 9 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(9).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "Post 7 ថ្ងៃ និងវីដេអូ 30 វិនាទី", blocks: [
      { type: "input", key: "shop", label: "ហាង ឬមុខរបររបស់អ្នក", placeholder: "ហាងកាហ្វេ" },
      { type: "prompt", uses: "shop", fallback: "ហាងកាហ្វេ", text: "សូមធ្វើតារាង Post 7 ថ្ងៃ សម្រាប់{shop}។ មាន ថ្ងៃ ប្រធានបទ រូបឬវីដេអូ ប្រយោគដំបូង និងអ្វីដែលចង់ឲ្យគេធ្វើ។ វីដេអូខ្លី 2 លក់មិនលើស 1 ថ្ងៃ។", copy: "Copy Prompt" },
      { type: "links", items: [["ChatGPT", "https://chatgpt.com"], ["Claude", "https://claude.ai"]] },
      { type: "ticks", items: [
        ["a0", "<b>សុំ Post 7 ថ្ងៃ</b>ផ្ញើ Prompt នេះ"],
        ["a1", "<b>ដាក់រឿងពិត 1</b>ដែលកើតក្នុងហាងអ្នក"],
        ["a2", "<b>ជ្រើស 1 ថ្ងៃ</b>សុំសាច់រឿង 30 វិនាទី"],
        ["a3", "<b>អានឮៗ ហើយថត</b>ដោយទូរសព្ទ"],
      ] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["ក្នុង 7 ថ្ងៃ គួរបង្ហោះ Post លក់ប៉ុន្មានថ្ងៃ?", ["រាល់ថ្ងៃ", "1 ថ្ងៃ"], 1, "ថ្ងៃផ្សេង បង្រៀន បង្ហាញទំនិញ ឬរឿងអតិថិជន។"],
        ["ប្រយោគដំបូងមួយណា ធ្វើឲ្យគេឈប់មើល?", ["ហេតុអ្វីសាប៊ូបងរលាយអស់ក្នុង 1 សប្ដាហ៍?", "សួស្ដី ថ្ងៃនេះខ្ញុំចង់មកណែនាំ..."], 0, "ចំរឿងភ្លាម ក្នុង 3 វិនាទីដំបូង។"],
        ["បានសាច់រឿងពី AI ហើយ។ មុនថត ធ្វើអ្វី?", ["ថតភ្លាម", "ឲ្យវាសរសេរវែងជាងនេះ", "អានឮៗ ហើយកាត់ម៉ោង"], 2, "អានទៅទាក់ត្រង់ណា កែត្រង់នោះ។"],
      ] },
    ] },
  ],
};
