// លំហាត់មេរៀនទី 7 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(7).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "ធ្វើរូប 1 និងវីដេអូ 1", blocks: [
      { type: "ticks", items: [
        ["a0", "<b>ថតផលិតផល 1</b>ដោយទូរសព្ទ"],
        ["a1", "<b>ឲ្យ AI ប្ដូរផ្ទៃខាងក្រោយ</b>ChatGPT ឬ Gemini"],
      ] },
      { type: "html", html: "<h3>យករូបនោះទៅ Google Flow</h3>" },
      { type: "prompt", text: "កាមេរ៉ាចូលជិតផលិតផលយឺតៗ។ មានភ្លេងស្រាល។ កុំប្ដូររូបរាង ពណ៌ ឬស្លាករបស់ផលិតផល។ កុំដាក់អក្សរ។", copy: "Copy Prompt" },
      { type: "links", items: [["ChatGPT", "https://chatgpt.com"], ["Gemini", "https://gemini.google.com"], ["Google Flow", "https://labs.google/fx/tools/flow"]] },
      { type: "ticks", items: [
        ["a2", "<b>ធ្វើវីដេអូ 1</b>ដាក់រូប និង Prompt នេះ ហើយចុច Generate"],
        ["a3", "<b>មើលឲ្យចប់</b>ផលិតផលនៅដូចដើមទេ?"],
      ] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["ចង់ដាក់អក្សរខ្មែរលើរូប។ ធ្វើបែបណាល្អ?", ["ឲ្យ AI សរសេរក្នុងរូបតែម្ដង", "ដាក់អក្សរក្នុង Canva ឬ CapCut"], 1, "AI ងាយសរសេរខ្មែរខុសលើរូប។"],
        ["ឲ្យ AI ប្ដូរផ្ទៃខាងក្រោយរូបទំនិញ។ ត្រូវប្រាប់អ្វីទៀត?", ["កុំប្ដូររូបរាង ពណ៌ ឬស្លាកទំនិញ", "ធ្វើឲ្យទំនិញធំជាងពិត"], 0, "អតិថិជនត្រូវឃើញទំនិញដូចពិត។"],
        ["វីដេអូខ្លី 1 គួរមានចលនាប៉ុន្មាន?", ["5", "3", "1"], 2, "ចលនា 1 ងាយចេញល្អជាង។"],
      ] },
    ] },
  ],
};
