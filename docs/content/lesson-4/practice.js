// លំហាត់មេរៀនទី 4 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(4).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "រកហាងគូប្រជែង 3 ហើយឆែក", blocks: [
      { type: "input", key: "shop", label: "ហាង ឬមុខរបររបស់អ្នក", placeholder: "ហាងកាហ្វេ" },
      { type: "prompt", uses: "shop", fallback: "ហាងកាហ្វេ", text: "សូមស្វែងរក{shop} 3 កន្លែងនៅភ្នំពេញ។ ប្រាប់ឈ្មោះ តម្លៃ និងតំណប្រភព។ បើរកមិនឃើញ សូមសរសេរថា «រកមិនឃើញ» កុំទាយ។", copy: "Copy Prompt" },
      { type: "links", items: [["ChatGPT", "https://chatgpt.com"]] },
      { type: "ticks", items: [
        ["a0", "<b>សួរ AI</b>ចុច + ជ្រើស Web search ហើយផ្ញើ"],
        ["a1", "<b>បើកប្រភពម្ដងមួយ</b>ហាងមានពិតទេ?"],
        ["a2", "<b>មើលតម្លៃ និងថ្ងៃខែ</b>នៅត្រូវទេ?"],
        ["a3", "<b>រាប់មើល</b>ខុសប៉ុន្មានក្នុង 3?"],
      ] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["AI ប្រាប់ថា «ទីផ្សារកើនឡើង 40%» តែគ្មានប្រភព។ ធ្វើម៉េច?", ["យកទៅបង្ហោះភ្លាម", "សុំប្រភព ហើយឆែកសិន"], 1, "លេខគ្មានប្រភព អាចជារឿងដែល AI តែង។"],
        ["ចុចតំណដែល AI ឲ្យ តែរកទំព័រមិនឃើញ។ មានន័យថាម៉េច?", ["កុំទាន់ជឿ រកប្រភពផ្សេង", "ព័ត៌មានត្រូវហើយ"], 0, "ពេលខ្លះ AI តែងតំណដែលគ្មានពិត។"],
        ["សំឡេងដូចប្អូន ខលមកសុំលុយបន្ទាន់។ ធ្វើម៉េច?", ["ផ្ទេរលុយភ្លាម", "ឲ្យលេខកូដ OTP", "ដាក់ចុះ ហើយហៅទៅលេខចាស់របស់គាត់"], 2, "AI អាចធ្វើសំឡេងឲ្យដូចបាន។ ហៅទៅខ្លួនឯង ទើបដឹងច្បាស់។"],
      ] },
    ] },
  ],
};
