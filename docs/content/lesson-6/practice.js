// លំហាត់មេរៀនទី 6 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(6).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "ធ្វើសម្រង់តម្លៃ 1", blocks: [
      { type: "prompt", text: "សូមធ្វើ File Excel សម្រង់តម្លៃ។ ទំនិញ 3 មុខ មានចំនួន តម្លៃ 1 និងសរុប។ បញ្ចុះតម្លៃ 10% រួចគិតលុយត្រូវបង់។ ដាក់ឈ្មោះហាងខាងលើ។", copy: "Copy Prompt" },
      { type: "links", items: [["Claude", "https://claude.ai"]] },
      { type: "ticks", items: [
        ["a0", "<b>ចម្លង Prompt នេះ</b>ចូល Claude"],
        ["a1", "<b>ចុច Download</b>បើក File"],
        ["a2", "<b>ឆែកលេខ</b>«100 បញ្ចុះ 10% ត្រូវបង់ 90»"],
      ] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["AI សង្ខេបឯកសារ 30 ទំព័រ។ ចង់ឆែកថាត្រូវឬអត់ សុំអ្វី?", ["សុំលេខទំព័រ", "សុំឲ្យសរសេរវែងជាងនេះ"], 0, "មានលេខទំព័រ យើងបើកមើលផ្ទាល់បាន។"],
        ["AI ធ្វើតារាងលុយរួចហើយ។ មុនប្រើ ធ្វើអ្វី?", ["ប្រើភ្លាម", "ប្ដូរពណ៌", "សាកវាយលេខងាយៗ ហើយមើលថាបូកត្រូវទេ"], 2, "ឧទាហរណ៍ ចំណូល 100 ចំណាយ 30 ត្រូវនៅសល់ 70។"],
        ["ចង់ឲ្យ AI ធ្វើស្លាយ។ សុំអ្វីមុន?", ["សុំរូបច្រើនៗ", "សុំគម្រោងសិន"], 1, "កែគម្រោង ងាយជាងកែស្លាយទាំងមូល។"],
      ] },
    ] },
  ],
};
