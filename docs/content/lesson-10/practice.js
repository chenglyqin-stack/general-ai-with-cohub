// លំហាត់មេរៀនទី 10 — one exercise and a short quiz; assets/practice.js draws them.
// Keep the `key` names once students have started: their saved answers use them.
COHUB.lesson(10).practice = {
  sections: [
    { id: "ex", nav: "លំហាត់", title: "ឲ្យ Claude ជាមេក្រុម សម្រាប់ហាងអ្នក", blocks: [
      { type: "input", key: "shop", label: "ហាង ឬមុខរបររបស់អ្នក", placeholder: "ហាងកាហ្វេ" },
      { type: "prompt", uses: "shop", fallback: "ហាងកាហ្វេ", text: "ខ្ញុំមាន{shop} ហើយចង់លក់ទំនិញថ្មី ចុងសប្ដាហ៍នេះ។ អ្នកជាមេក្រុម។ សូមរៀបផែនការខ្លី រួចសរសេរ Prompt 1 ឲ្យ ChatGPT ធ្វើរូបផ្ទាំងផ្សាយ និង Prompt 1 ឲ្យ Gemini ធ្វើរូបផលិតផល។ ឲ្យរូបទាំង 2 ស្ទីលដូចគ្នា។", copy: "Copy Prompt" },
      { type: "links", items: [["Claude", "https://claude.ai"], ["ChatGPT", "https://chatgpt.com"], ["Gemini", "https://gemini.google.com"]] },
      { type: "ticks", items: [
        ["a0", "<b>ជ្រើសរឿង 1</b>ទំនិញថ្មី ឬបញ្ចុះតម្លៃ"],
        ["a1", "<b>ឲ្យ Claude រៀបផែនការ</b>និង Prompt 2"],
        ["a2", "<b>ឲ្យ ChatGPT និង Gemini ធ្វើ</b>រូប 2 ស្ទីលដូចគ្នា"],
        ["a3", "<b>យកមក Claude វិញ</b>Post 1 និងចម្លើយ 3"],
      ] },
    ] },
    { id: "quiz", nav: "សំណួរ", title: "សំណួរខ្លី 3", blocks: [
      // [question, options, index of the right option, explanation]
      { type: "quiz", key: "q", items: [
        ["ក្នុងក្រុមនេះ Claude ធ្វើអ្វី?", ["គិតផែនការ និងផ្គុំការងារ", "សម្រេចជំនួសយើង"], 0, "Claude ជាមេក្រុម អ្នកជាថៅកែ។"],
        ["បានរូបពី ChatGPT និង Gemini ហើយ។ ធ្វើអ្វីបន្ត?", ["បង្ហោះភ្លាម", "យកឲ្យ Claude ពិនិត្យ ហើយសុំអត្ថបទ"], 1, "វាមើលថាស្ទីលត្រូវគ្នាទេ រួចសរសេរ Post ឲ្យ។"],
        ["មុនបង្ហោះ អ្នកណាអានចុងក្រោយ?", ["ChatGPT", "Gemini", "អ្នកខ្លួនឯង"], 2, "AI ជួយធ្វើ តែអ្នកជាអ្នកសម្រេច។"],
      ] },
    ] },
  ],
};
