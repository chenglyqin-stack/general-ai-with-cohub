// ធ្វើតាមជំហាន — step-by-step guides, one drawn screen per step.
// Guide: { id, icon, title, note, lessons, url, steps, fix }; fix and a group's fix: [problem, answer]
// Step:  { t: what to do, d: detail, s: screen, copy: text to copy }
// Screen (drawn by assets/guides.js); a label starting with * is the thing to press:
//   u address · side sidebar · h heading · btn buttons · form [label, value] · menu pop-up menu
//   me / ai chat bubbles · file img|vid|xls|doc|app|deck, under = buttons below it
//   box text in the chat box · add / mic / send = 1 marks that button to press
{
  const HI = "សួស្ដី! សូមឆ្លើយជាភាសាខ្មែរ";
  const hello = u => ({ t: "សាកសួរវាជាភាសាខ្មែរ", d: "បើវាឆ្លើយជាភាសាខ្មែរ មានន័យថាគណនីប្រើបានហើយ", copy: HI, s: { u, me: HI, ai: "សួស្ដី! ថ្ងៃនេះ ឲ្យខ្ញុំជួយអ្វី?" } });
  // The student does not know how to write a prompt: Claude or Gemini writes it, then copy and paste.
  const writer = (id, icon, title, lessons, copy, idea, out, to, u, file) => ({
    id, icon, title, note: "មិនអស់លុយ មានចំនួនកំណត់", lessons, steps: [
      { t: "បើក Claude ឬ Gemini", d: "ចូល claude.ai ឬ gemini.google.com រួចចុច New chat", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "សរសេរនៅទីនេះ" } },
      { t: "ចម្លងសារនេះទៅដាក់ក្នុងឆាត ហើយផ្ញើ", d: "ប្ដូរពាក្យក្នុងសញ្ញា [ ] ឲ្យទៅជារឿងដែលអ្នកចង់បាន", copy, s: { u: "claude.ai", box: idea, send: 1 } },
      { t: "ចុច Copy ដើម្បីចម្លង Prompt ដែលវាសរសេរ", d: "បើមិនទាន់ចូលចិត្ត ប្រាប់វាឲ្យកែសិន", s: { u: "claude.ai", ai: out, under: ["*Copy"] } },
      { t: `យកទៅបិទភ្ជាប់ក្នុង ${to}`, d: "ចុចឲ្យជាប់ក្នុងប្រអប់សរសេរ ជ្រើស Paste រួចចុចផ្ញើ", s: { u, menu: ["*Paste"], box: "", hotbox: 1 } },
      { t: "មើលអ្វីដែលវាធ្វើមកឲ្យ", d: "បើចង់កែ សរសេរប្រាប់វាម្ដង 1 ចំណុច", s: { u, ...file } },
    ],
  });

  COHUB.guides = [
    { group: "បើកគណនី", items: [
      { id: "chatgpt", fix: [["រកអ៊ីមែលបញ្ជាក់មិនឃើញ", "មើលក្នុង Spam។ នៅតែគ្មាន ចុចផ្ញើម្ដងទៀត។"], ["ចូលម្ដងទៀតមិនបាន", "ចូលតាមវិធីដដែល។ បើកដោយ Google ត្រូវចូលដោយ Google។"]], icon: "key", title: "បើកគណនី ChatGPT", note: "មិនអស់លុយ", lessons: [1], url: "https://chatgpt.com", steps: [
        { t: "បើក Website chatgpt.com", d: "បើប្រើទូរសព្ទ អ្នកអាចដំឡើង App ChatGPT ជំនួសក៏បាន", s: { u: "*chatgpt.com", h: "ChatGPT" } },
        { t: "ចុចប៊ូតុង Sign up", d: "ប៊ូតុងនេះសម្រាប់អ្នកដែលមិនទាន់មានគណនី", s: { u: "chatgpt.com", h: "ChatGPT", btn: ["Log in", "*Sign up"] } },
        { t: "ជ្រើស Continue with Google ឬវាយអ៊ីមែល", d: "ប្រើគណនី Google លឿនជាង ព្រោះមិនបាច់បង្កើតពាក្យសម្ងាត់ថ្មី", s: { u: "chatgpt.com", h: "បង្កើតគណនី", btn: ["*Continue with Google", "Email address"] } },
        { t: "បំពេញឈ្មោះ និងថ្ងៃខែឆ្នាំកំណើត", d: "ដាក់ឲ្យត្រូវនឹងការពិត រួចចុច Continue", s: { u: "chatgpt.com", form: [["ឈ្មោះ", "សុខា"], ["ថ្ងៃខែឆ្នាំកំណើត", "01 / 01 / 2000"]], btn: ["*Continue"] } },
        hello("chatgpt.com"),
      ] },
      { id: "gemini", fix: [["វាមិនឲ្យចូល", "សាកប្រើ Gmail ផ្ទាល់ខ្លួន កុំប្រើអ៊ីមែលសាលា ឬក្រុមហ៊ុន។"]], icon: "key", title: "ចូលប្រើ Gemini", note: "មិនអស់លុយ · ប្រើ Gmail ដែលមានស្រាប់", lessons: [1], url: "https://gemini.google.com", steps: [
        { t: "បើក Website gemini.google.com", d: "បើប្រើទូរសព្ទ អ្នកអាចដំឡើង App Gemini ជំនួសក៏បាន", s: { u: "*gemini.google.com", h: "Gemini" } },
        { t: "ចុចប៊ូតុង Sign in", d: "ប៊ូតុងនេះនៅខាងលើ ផ្នែកខាងស្ដាំ", s: { u: "gemini.google.com", top: "*Sign in", h: "Gemini" } },
        { t: "ជ្រើសគណនី Google របស់អ្នក", d: "បើអ្នកមាន Gmail ហើយ មិនបាច់បង្កើតគណនីថ្មីទេ", s: { u: "accounts.google.com", h: "ជ្រើសគណនី", btn: ["*សុខា · Gmail", "គណនីផ្សេង"] } },
        hello("gemini.google.com"),
      ] },
      { id: "claude", fix: [["មិនទទួលបានលេខកូដ SMS", "ជ្រើស +855 ហើយវាយលេខដោយមិនដាក់ 0 ខាងមុខ។"], ["រកអ៊ីមែលពី Claude មិនឃើញ", "មើលក្នុង Spam។"]], icon: "key", title: "បើកគណនី Claude", note: "មិនអស់លុយ · 18 ឆ្នាំឡើង", lessons: [1], url: "https://claude.ai", steps: [
        { t: "បើក Website claude.ai", d: "បើប្រើទូរសព្ទ អ្នកអាចដំឡើង App Claude ជំនួសក៏បាន", s: { u: "*claude.ai", h: "Claude" } },
        { t: "ចុច Continue with Google", d: "បើប្រើអ៊ីមែលវិញ វាយអ៊ីមែល រួចបើកអ៊ីមែល ហើយចុច Link ដែល Claude ផ្ញើមក", s: { u: "claude.ai", h: "Claude", btn: ["*Continue with Google", "Continue with email"] } },
        { t: "បញ្ជាក់លេខទូរសព្ទ បើវាសួររក", d: "វាយលេខទូរសព្ទ រួចដាក់លេខកូដដែលអ្នកទទួលតាម SMS", s: { u: "claude.ai", form: [["លេខទូរសព្ទ", "+855 ..."], ["លេខកូដ SMS", "• • • • • •"]], btn: ["*Continue"] } },
        hello("claude.ai"),
      ] },
      { id: "safe", icon: "shield", title: "4 យ៉ាងនេះ កុំដាក់ចូល AI", lessons: [1], never: [
        ["ពាក្យសម្ងាត់", "Facebook អ៊ីមែល និងធនាគារ"],
        ["លេខកូដ OTP", "លេខកូដដែលផ្ញើមកតាម SMS"],
        ["កាតធនាគារ", "លេខកាត និងលេខ PIN"],
        ["អត្តសញ្ញាណប័ណ្ណ", "លេខ និងរូបថត"],
      ] },
    ] },
    { group: "សួរ AI", fix: ["វាឆ្លើយជាភាសាអង់គ្លេស", "សរសេរបន្ថែម៖ «សូមឆ្លើយជាភាសាខ្មែរ»។"], items: [
      writer("prompt", "lightbulb", "មិនចេះសរសេរ Prompt? ឲ្យ AI សរសេរឲ្យ", [2],
        "ខ្ញុំមិនចេះសរសេរ Prompt ទេ។ ខ្ញុំចង់ឲ្យ AI ជួយ៖ [សរសេរ Post លក់សាប៊ូ]។ សូមសួរខ្ញុំ 3 សំណួរសិន រួចសរសេរ Prompt 1 ដែលខ្ញុំអាចចម្លងយកទៅប្រើបានភ្លាម។",
        "ខ្ញុំមិនចេះសរសេរ Prompt ទេ...", "Prompt របស់អ្នក៖ ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ...", "AI ដែលអ្នកចង់ប្រើ", "chatgpt.com", { ai: "នេះជា Post របស់អ្នក..." }),
      { id: "ask", icon: "chat", title: "សរសេរ Prompt ដោយខ្លួនឯង", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [2, 3], steps: [
        { t: "បើកឆាតថ្មី", d: "ចូល ChatGPT, Gemini ឬ Claude រួចចុច New chat", s: { u: "claude.ai", side: ["*+ New chat"], box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់វាឲ្យគ្រប់ 5 យ៉ាង", d: "ប្រាប់ថាអ្នកជាអ្នកណា ចង់បានអ្វី សរសេរឲ្យអ្នកណាអាន ចង់ឲ្យនិយាយបែបណា និងចង់បានវែងប៉ុនណា", copy: "ខ្ញុំលក់សាប៊ូម្លិះធ្វើដោយដៃ នៅភ្នំពេញ។ សូមសរសេរ Post Facebook 1 សម្រាប់ម្ដាយវ័យក្មេង។ និយាយរាក់ទាក់ កុំអួតហួសពិត មិនលើស 4 ប្រយោគ។", s: { u: "claude.ai", box: "ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ...", hotbox: 1 } },
        { t: "ចុចប៊ូតុងផ្ញើ", d: "រង់ចាំបន្តិច វានឹងសរសេរចម្លើយមកឲ្យអ្នក", s: { u: "claude.ai", box: "ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ...", send: 1 } },
        { t: "បើមិនទាន់ចូលចិត្ត សួរបន្តក្នុងឆាតដដែល", d: "ប្រាប់វាម្ដង 1 ចំណុច ថាចង់ឲ្យកែត្រង់ណា", copy: "ឲ្យខ្លីជាងនេះ ហើយនិយាយឲ្យរាក់ទាក់ជាងនេះ", s: { u: "claude.ai", ai: "នេះជា Post ទី 1...", me: "ឲ្យខ្លីជាងនេះ", flip: 1 } },
      ] },
      { id: "style", icon: "users", title: "ឲ្យ AI សរសេរដូចអ្នកនិយាយ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [3], steps: [
        { t: "រក Post ចាស់ 2 ឬ 3 ដែលអ្នកសរសេរខ្លួនឯង", d: "ចម្លង Post ទាំងនោះទុក ដើម្បីយកទៅឲ្យ AI អាន", s: { h: "Post ចាស់របស់អ្នក", under: ["*Copy"] } },
        { t: "ដាក់ Post ទាំងនោះក្នុងឆាត ជាមួយសារនេះ", d: "ចម្លងសារខាងក្រោម រួចបិទភ្ជាប់ Post ចាស់របស់អ្នកពីក្រោមវា ហើយចុចផ្ញើ", copy: "នេះជា Post ចាស់របស់ខ្ញុំ។ សូមសង្ខេបរបៀបសរសេររបស់ខ្ញុំជា 3 ចំណុច។", s: { u: "claude.ai", box: "នេះជា Post ចាស់របស់ខ្ញុំ...", send: 1 } },
        { t: "មើលថាវានិយាយពីអ្នកត្រូវឬអត់", d: "បើខុសត្រង់ណា ប្រាប់វាឲ្យកែត្រង់នោះសិន", s: { u: "claude.ai", ai: "1. ប្រយោគខ្លី 2. និយាយរាក់ទាក់...", me: "ត្រូវហើយ", flip: 1 } },
        { t: "ឲ្យវាសរសេរ Post ថ្មី តាមរបៀបនោះ", d: "ធ្វើក្នុងឆាតដដែល ដើម្បីឲ្យវានៅចាំរបៀបសរសេររបស់អ្នក", copy: "សូមប្រើរបៀបនិយាយដដែលនេះ សរសេរ Post 1 អំពីសាប៊ូក្លិនម្លិះ។", s: { u: "claude.ai", me: "សរសេរ Post 1 អំពីសាប៊ូ", ai: "នេះជា Post ថ្មី..." } },
      ] },
      { id: "photo", icon: "search", title: "ថតរូប ហើយសួរ AI", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [3], steps: [
        { t: "ថតរូបអ្វីដែលអ្នកចង់សួរ ឲ្យច្បាស់", d: "ដូចជា សៀវភៅណែនាំ ស្លាកទំនិញ ឬម៉ឺនុយភាសាបរទេស", s: { file: "img", under: ["*ថតរូប"] } },
        { t: "ចុចប៊ូតុង + ហើយដាក់រូបចូល", d: "ធ្វើក្នុង ChatGPT ឬ Gemini ដូចផ្ញើរូបឲ្យមិត្តភក្ដិ", s: { u: "chatgpt.com", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "សរសេរសំណួរជាភាសាខ្មែរ", d: "រួចចុចប៊ូតុងផ្ញើ ហើយរង់ចាំវាឆ្លើយ", copy: "សូមប្រាប់ជាភាសាខ្មែរងាយៗ៖ ក្នុងរូបនេះសរសេរអ្វី ហើយខ្ញុំត្រូវធ្វើអ្វី?", s: { u: "chatgpt.com", file: "img", box: "ក្នុងរូបនេះសរសេរអ្វី?", send: 1 } },
        { t: "អានចម្លើយ ហើយសួរបន្តបើមិនទាន់យល់", d: "ដូចជា «ពាក្យនេះមានន័យអ្វី?»", s: { u: "chatgpt.com", ai: "ក្នុងរូបនេះសរសេរថា..." } },
      ] },
      { id: "talk", fix: [["វាស្ដាប់ខ្មែរមិនច្បាស់", "និយាយយឺតៗ ប្រយោគខ្លីៗ ឬវាយអក្សរជំនួស។"]], icon: "mic", title: "និយាយផ្ទាល់ជាមួយ AI", note: "មិនអស់លុយ មានចំនួនកំណត់ · លើទូរសព្ទ", lessons: [1, 5], steps: [
        { t: "បើក App AI លើទូរសព្ទ", d: "ប្រើ App ChatGPT ឬ App Gemini", s: { h: "App លើទូរសព្ទ", btn: ["*ChatGPT", "Gemini"] } },
        { t: "ចុចប៊ូតុងសម្រាប់និយាយផ្ទាល់", d: "ក្នុង ChatGPT ប៊ូតុងនេះឈ្មោះ Voice ហើយក្នុង Gemini ឈ្មោះ Live", s: { box: "សរសេរនៅទីនេះ", mic: 1 } },
        { t: "ចុច Allow ឲ្យវាប្រើមីក្រូទូរសព្ទ", d: "វាសួរតែពេលអ្នកប្រើលើកដំបូងប៉ុណ្ណោះ", s: { h: "ប្រើ Microphone?", btn: ["*Allow", "Don't allow"] } },
        { t: "និយាយធម្មតា ដូចខលរកគ្នា", d: "វានឹងនិយាយតបមកវិញ ហើយអ្នកអាចកាត់សួរវាបានគ្រប់ពេល", s: { talk: 1 } },
      ] },
      { id: "search", icon: "link", title: "ឲ្យ ChatGPT រកព័ត៌មានលើអ៊ីនធឺណិត", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [4], url: "https://chatgpt.com", steps: [
        { t: "ចុចប៊ូតុង + ក្បែរកន្លែងសរសេរ", d: "វានឹងបង្ហាញជម្រើសផ្សេងៗឲ្យអ្នករើស", s: { u: "chatgpt.com", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "ជ្រើសពាក្យ Web search", d: "ដើម្បីឲ្យវាចូលរកក្នុង Website មុននឹងឆ្លើយ", s: { u: "chatgpt.com", menu: ["Add photos & files", "*Web search"], box: "" } },
        { t: "សរសេរសំណួរដែលអ្នកចង់ដឹង", d: "រួចចុចប៊ូតុងផ្ញើ ហើយរង់ចាំវាឆ្លើយ", copy: "សូមស្វែងរកហាងលក់សាប៊ូធ្វើដោយដៃ 5 នៅភ្នំពេញ។ ប្រាប់ឈ្មោះ តម្លៃ និងតំណប្រភព។ បើរកមិនឃើញ សូមសរសេរថា «រកមិនឃើញ» កុំទាយ។", s: { u: "chatgpt.com", box: "សូមស្វែងរកហាងលក់សាប៊ូ...", send: 1 } },
        { t: "ចុច Sources ដើម្បីមើលប្រភព", d: "បើក Website នោះអានដោយផ្ទាល់ មើលថ្ងៃខែថាថ្មីឬចាស់ រួចរកមើលកន្លែងមួយទៀតថានិយាយដូចគ្នាឬអត់", s: { u: "chatgpt.com", ai: "ខ្ញុំរកឃើញហាង...", under: ["*Sources"] } },
      ] },
      { id: "move", icon: "paperplane", title: "អស់ចំនួន? យកការងារទៅ AI មួយទៀត", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [5], steps: [
        { t: "សុំឲ្យ AI ទី 1 សង្ខេបការងារ", d: "ចម្លងសារខាងក្រោម ទៅដាក់ក្នុងឆាតដែលអ្នកកំពុងធ្វើ", copy: "សូមសង្ខេបអ្វីដែលយើងបានធ្វើ៖ ខ្ញុំជាអ្នកណា ខ្ញុំចង់បានអ្វី ធ្វើដល់ណា ហើយនៅសល់អ្វី។ ខ្ញុំនឹងយកទៅប្រើក្នុងឆាតថ្មី។", s: { u: "chatgpt.com", box: "សូមសង្ខេបអ្វីដែលយើងបានធ្វើ...", send: 1 } },
        { t: "ចុច Copy ដើម្បីចម្លងចម្លើយនោះ", d: "ប៊ូតុង Copy នៅខាងក្រោមចម្លើយ", s: { u: "chatgpt.com", ai: "យើងបានធ្វើ Post 2 ហើយ...", under: ["*Copy"] } },
        { t: "បើក AI មួយទៀត ហើយចុច New chat", d: "ដូចជា ពី ChatGPT ទៅ Claude", s: { u: "claude.ai", side: ["*+ New chat"], box: "សរសេរនៅទីនេះ" } },
        { t: "បិទភ្ជាប់ចម្លើយនោះ ហើយធ្វើការបន្ត", d: "សរសេរបន្ថែមថា «សូមធ្វើបន្តពីត្រង់នេះ» រួចចុចផ្ញើ", s: { u: "claude.ai", menu: ["*Paste"], box: "", hotbox: 1 } },
      ] },
      { id: "learn", icon: "graduationcap", title: "ឲ្យ AI ធ្វើជាគ្រូរបស់អ្នក", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [5], steps: [
        { t: "បើកឆាតថ្មី", d: "ប្រើ ChatGPT, Gemini ឬ Claude មួយណាក៏បាន", s: { u: "gemini.google.com", side: ["*+ New chat"], box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់វាថាអ្នកចង់រៀនអ្វី", d: "ប្រាប់ផងថាអ្នកទើបចាប់ផ្ដើម ដើម្បីឲ្យវាពន្យល់ងាយៗ", copy: "សូមធ្វើជាគ្រូរបស់ខ្ញុំ។ ខ្ញុំចង់រៀនភាសាអង់គ្លេស ហើយទើបចាប់ផ្ដើម។ សួរខ្ញុំម្ដង 1 សំណួរ រង់ចាំខ្ញុំឆ្លើយ។ បើខុស ពន្យល់ជាភាសាខ្មែរ។", s: { u: "gemini.google.com", box: "សូមធ្វើជាគ្រូរបស់ខ្ញុំ...", send: 1 } },
        { t: "ឆ្លើយសំណួរវា ម្ដង 1 សំណួរ", d: "បើឆ្លើយខុស វានឹងពន្យល់ប្រាប់អ្នកជាភាសាខ្មែរ", s: { u: "gemini.google.com", ai: "How are you today?", me: "I am fine.", flip: 1 } },
      ] },
    ] },
    { group: "រូបភាព", fix: ["អក្សរខ្មែរលើរូបខុស", "សុំរូបគ្មានអក្សរ រួចដាក់អក្សរក្នុង Canva ឬ CapCut។"], items: [
      writer("prompt-image", "lightbulb", "ឲ្យ Claude ឬ Gemini សរសេរ Prompt រូបភាព", [7],
        "ខ្ញុំចង់បង្កើតរូបភាពដោយ AI៖ [សាប៊ូម្លិះលើតុឈើ]។ សូមសរសេរ Prompt រូបភាព 1 ឲ្យខ្ញុំ ដោយប្រាប់ឲ្យគ្រប់ 5 យ៉ាង៖ រូបអ្វី ដាក់នៅកន្លែងណា ពន្លឺបែបណា ថតពីខាងណា និងយកទៅដាក់ Facebook ទំហំ 4:5។ កុំដាក់អក្សរក្នុងរូប។ ឲ្យតែ Prompt មក ខ្ញុំនឹងចម្លងយកទៅប្រើ។",
        "ខ្ញុំចង់បង្កើតរូបភាពដោយ AI...", "សាប៊ូម្លិះ 1 ដុំ លើតុឈើ ពន្លឺពេលព្រឹក...", "ChatGPT ឬ Gemini", "gemini.google.com", { file: "img" }),
      { id: "image-chatgpt", icon: "star", title: "បង្កើតរូបក្នុង ChatGPT", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [7, 10], url: "https://chatgpt.com", help: "prompt-image", steps: [
        { t: "ចុចពាក្យ Images", d: "វានៅរបារខាងឆ្វេង។ បើប្រើទូរសព្ទ ចុចម៉ឺនុយសិន ទើបឃើញ", s: { u: "chatgpt.com", side: ["+ New chat", "*Images"], box: "" } },
        { t: "សរសេរប្រាប់ថាចង់បានរូបបែបណា", d: "ចម្លងគំរូនេះ ប្ដូរឈ្មោះទំនិញជារបស់អ្នក រួចចុចផ្ញើ", copy: "បង្កើតរូបសាប៊ូក្លិនម្លិះ 1 ដុំ លើតុឈើ មានផ្កាម្លិះនៅក្បែរ ពន្លឺពេលព្រឹក ទំហំ 4:5។ កុំដាក់អក្សរ។", s: { u: "chatgpt.com", box: "បង្កើតរូបសាប៊ូក្លិនម្លិះ...", send: 1 } },
        { t: "រង់ចាំបន្តិច រួចមើលរូបដែលវាធ្វើ", d: "បើចង់កែ សរសេរប្រាប់វាម្ដង 1 ចំណុច ដូចជា «ធ្វើឲ្យភ្លឺជាងនេះ»", s: { u: "chatgpt.com", file: "img" } },
        { t: "ចុច Download ដើម្បីរក្សាទុករូប", d: "បើប្រើទូរសព្ទ ចុច Save រូបនឹងចូលក្នុងទូរសព្ទអ្នក", s: { u: "chatgpt.com", file: "img", under: ["*Download"] } },
      ] },
      { id: "image-gemini", icon: "star", title: "បង្កើតរូបក្នុង Gemini", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [7, 10], url: "https://gemini.google.com", help: "prompt-image", steps: [
        { t: "បើករបារខាងឆ្វេង ហើយចុច Images", d: "ប៊ូតុងបើករបារនៅខាងលើ ផ្នែកខាងឆ្វេង", s: { u: "gemini.google.com", side: ["+ New chat", "*Images", "Library"], box: "" } },
        { t: "សរសេរប្រាប់ថាចង់បានរូបបែបណា", d: "ចម្លងគំរូនេះ ប្ដូរឈ្មោះទំនិញជារបស់អ្នក រួចចុច Submit", copy: "បង្កើតរូបសាប៊ូក្លិនម្លិះ 1 ដុំ លើតុឈើ មានផ្កាម្លិះនៅក្បែរ ពន្លឺពេលព្រឹក ទំហំ 4:5។ កុំដាក់អក្សរ។", s: { u: "gemini.google.com", box: "បង្កើតរូបសាប៊ូក្លិនម្លិះ...", send: 1 } },
        { t: "រង់ចាំបន្តិច រួចមើលរូបដែលវាធ្វើ", d: "បើចង់កែ សរសេរប្រាប់វាម្ដង 1 ចំណុច ដូចជា «ធ្វើឲ្យភ្លឺជាងនេះ»", s: { u: "gemini.google.com", file: "img" } },
        { t: "ចុច Download full size ដើម្បីរក្សាទុករូប", d: "ដាក់ Mouse លើរូប ទើបឃើញប៊ូតុងនេះ", s: { u: "gemini.google.com", file: "img", under: ["*Download full size"] } },
      ] },
      { id: "image-edit", icon: "tool", title: "ប្ដូរផ្ទៃខាងក្រោយ រូបផលិតផល", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [7], url: "https://chatgpt.com", steps: [
        { t: "ថតរូបផលិតផលរបស់អ្នក", d: "ថតនៅកន្លែងភ្លឺ ហើយឲ្យឃើញផលិតផលច្បាស់ទាំងមូល", s: { file: "img", under: ["*ថតរូប"] } },
        { t: "បើក ChatGPT ចុច + ហើយដាក់រូបនោះចូល", d: "រង់ចាំរហូតដល់ឃើញរូបក្នុងប្រអប់សរសេរ", s: { u: "chatgpt.com", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់វាថាត្រូវប្ដូរអ្វី និងមិនត្រូវប្ដូរអ្វី", d: "ចម្លងគំរូនេះ រួចចុចផ្ញើ", copy: "ប្ដូរតែផ្ទៃខាងក្រោយ ឲ្យទៅជាតុឈើពណ៌ស្រាល មានពន្លឺពេលព្រឹក។ កុំប្ដូររូបរាង ពណ៌ ឬស្លាករបស់ផលិតផល។ ទំហំ 4:5។", s: { u: "chatgpt.com", file: "img", box: "ប្ដូរតែផ្ទៃខាងក្រោយ...", send: 1 } },
        { t: "មើលធៀបជាមួយរូបដើម រួចចុច Download", d: "មើលឲ្យប្រាកដថា ពណ៌ រូបរាង និងស្លាករបស់ផលិតផលនៅដដែល", s: { u: "chatgpt.com", file: "img", under: ["*Download"] } },
      ] },
    ] },
    { group: "វីដេអូ", items: [
      writer("prompt-video", "lightbulb", "ឲ្យ Claude ឬ Gemini សរសេរ Prompt វីដេអូ", [7],
        "ខ្ញុំចង់បង្កើតវីដេអូខ្លី 8 វិនាទីដោយ AI៖ [សាប៊ូម្លិះលើតុឈើ មានពពុះហោះ]។ សូមសរសេរ Prompt វីដេអូ 1 ជាភាសាអង់គ្លេស ដោយប្រាប់ អ្វីក្នុងវីដេអូ ចលនា 1 មុំថត ពន្លឺ និងសំឡេង។ ឲ្យតែ Prompt មក ខ្ញុំនឹងចម្លងយកទៅប្រើ។",
        "ខ្ញុំចង់បង្កើតវីដេអូខ្លី...", "A jasmine soap bar on a wooden table...", "Google Flow ឬ Gemini", "labs.google/fx/tools/flow", { file: "vid" }),
      { id: "video-flow", fix: [["ប្រើអស់ចំនួនថ្ងៃនេះ", "រង់ចាំថ្ងៃស្អែក ទើបធ្វើទៀតបាន។"], ["បើកមិនចេញ", "ប្រើ Chrome លើកុំព្យូទ័រ និងគណនី Google អាយុ 18 ឆ្នាំឡើង។"]], icon: "play", title: "បង្កើតវីដេអូក្នុង Google Flow", note: "មិនអស់លុយ មានចំនួនកំណត់ក្នុង 1 ថ្ងៃ · 18 ឆ្នាំឡើង · ល្អបំផុតលើកុំព្យូទ័រ", lessons: [7, 10], url: "https://labs.google/fx/tools/flow", help: "prompt-video", steps: [
        { t: "បើក Google Flow ក្នុង Chrome", d: "ចូលដោយគណនី Google របស់អ្នក រួចចុចបើក Project ថ្មី", s: { u: "labs.google/fx/tools/flow", h: "Google Flow", btn: ["*+ New project"] } },
        { t: "ចុចលើឈ្មោះ Model រួចជ្រើស Video", d: "ដំបូងវាដាក់សម្រាប់ធ្វើរូបភាព ដូច្នេះត្រូវប្ដូរទៅ Video សិន", s: { u: "labs.google/fx/tools/flow", menu: ["Image", "*Video"], box: "", pill: "Nano Banana Pro" } },
        { t: "បើចង់ឲ្យរូបរបស់អ្នកមានចលនា ចុច Frames", d: "ដាក់រូបលើពាក្យ Add start frame។ បើគ្មានរូបទេ រំលងជំហាននេះបាន", s: { u: "labs.google/fx/tools/flow", btn: ["*Frames", "Ingredients"], frame: "+ Add start frame" } },
        { t: "សរសេរប្រាប់ថាចង់បានវីដេអូបែបណា", d: "ចម្លងគំរូនេះទៅដាក់ក្នុងប្រអប់ ហើយប្ដូរតាមទំនិញរបស់អ្នក", copy: "A jasmine soap bar on a light wooden table, small bubbles slowly float up, soft morning light, camera moves in slowly, calm sound.", s: { u: "labs.google/fx/tools/flow", box: "A jasmine soap bar on...", hotbox: 1, pill: "Video" } },
        { t: "ជ្រើសទំហំ និងចំនួនវីដេអូ", d: "សម្រាប់ TikTok និង Reels ជ្រើស 9:16 ហើយធ្វើម្ដង 1 វីដេអូសិន", s: { u: "labs.google/fx/tools/flow", btn: ["*9:16", "16:9", "*1 វីដេអូ"] } },
        { t: "ចុច Generate ហើយរង់ចាំវាធ្វើ", d: "ពេលវីដេអូចេញមក ចុចលើវាដើម្បីមើល", s: { u: "labs.google/fx/tools/flow", file: "vid", under: ["*Generate"] } },
      ] },
      { id: "video-gemini", fix: [["រកមិនឃើញ Create video", "គណនីមិនទាន់បង់លុយ។ ប្រើ Google Flow ជំនួស។"]], icon: "play", title: "បង្កើតវីដេអូក្នុង Gemini", note: "ត្រូវបង់លុយ Google AI · 18 ឆ្នាំឡើង", lessons: [7], url: "https://gemini.google.com", help: "prompt-video", steps: [
        { t: "បើករបារខាងឆ្វេង ហើយចុច Create video", d: "បើប្រើទូរសព្ទ ចុច Menu រួចចុច Videos", s: { u: "gemini.google.com", side: ["+ New chat", "Images", "*Create video"], box: "" } },
        { t: "ចុច Add image ដើម្បីដាក់រូបរបស់អ្នក", d: "បើគ្មានរូបទេ រំលងជំហាននេះបាន", s: { u: "gemini.google.com", btn: ["*Add image", "Add video"], box: "" } },
        { t: "សរសេរប្រាប់ថាចង់បានវីដេអូបែបណា", d: "ចម្លងគំរូនេះទៅដាក់ក្នុងប្រអប់ រួចចុច Submit", copy: "A jasmine soap bar on a light wooden table, small bubbles slowly float up, soft morning light, camera moves in slowly, calm sound.", s: { u: "gemini.google.com", box: "A jasmine soap bar on...", send: 1 } },
        { t: "រង់ចាំវាធ្វើវីដេអូប៉ុន្មាននាទី", d: "ពេលកំពុងរង់ចាំ អ្នកមិនអាចប្រើឆាតនេះបានទេ", s: { u: "gemini.google.com", file: "vid" } },
        { t: "ចុច Share រួចចុច Download video", d: "វីដេអូនឹងរក្សាទុកក្នុងទូរសព្ទ ឬកុំព្យូទ័ររបស់អ្នក", s: { u: "gemini.google.com", file: "vid", under: ["*Share", "*Download video"] } },
      ] },
    ] },
    { group: "សំឡេងខ្មែរ", items: [
      { id: "voice", fix: [["វាអានមិនរលូន", "កាត់ប្រយោគឲ្យខ្លី ហើយដាក់ខណ្ឌ។"]], icon: "call", title: "ធ្វើសំឡេងខ្មែរក្នុង KiriTTS", note: "សាកមិនអស់លុយ ប្រហែល 6 នាទីក្នុង 1 ខែ · ប្រើលក់ដូរ ត្រូវបង់លុយ", lessons: [11], url: "https://kiritts.com", steps: [
        { t: "បើក Website kiritts.com", d: "ចុច Get started free ហើយបើកគណនី", s: { u: "kiritts.com", h: "KiriTTS", btn: ["*Get started free"] } },
        { t: "ដាក់អក្សរខ្មែរដែលអ្នកចង់ឲ្យវាអាន", d: "សរសេរប្រយោគខ្លីៗ ហើយដាក់សញ្ញាខណ្ឌ វានឹងអានបានរលូនជាង", copy: "ហេតុអ្វីសាប៊ូបងរលាយអស់ក្នុង 1 សប្ដាហ៍? ព្រោះវាត្រាំក្នុងទឹក។ ដាក់វាលើប្រអប់មានរន្ធ។ សាប៊ូនឹងប្រើបានយូរ។", s: { u: "kiritts.com", form: [["អក្សរ", "ហេតុអ្វីសាប៊ូបងរលាយអស់..."]] } },
        { t: "ជ្រើសសំឡេងដែលអ្នកចូលចិត្ត", d: "Maly ជាសំឡេងស្រី ហើយ Bora ជាសំឡេងប្រុស", s: { u: "kiritts.com", btn: ["*Maly", "Bora"] } },
        { t: "ចុច Generate Speech", d: "រង់ចាំបន្តិច វានឹងប្ដូរអក្សររបស់អ្នកទៅជាសំឡេង", s: { u: "kiritts.com", talk: 1, under: ["*Generate Speech"] } },
        { t: "ស្ដាប់សិន រួចទាញយកជា File MP3", d: "បើអានខុសពាក្យណា កែអក្សរ ហើយធ្វើម្ដងទៀត", s: { u: "kiritts.com", talk: 1, under: ["*MP3"] } },
      ] },
      { id: "voice-own", icon: "mic", title: "ឲ្យ AI និយាយដូចសំឡេងអ្នក", note: "ប្រើតែសំឡេងខ្លួនឯង ឬសុំម្ចាស់សំឡេងសិន", lessons: [11], url: "https://kiritts.com", steps: [
        { t: "ថតសំឡេងរបស់អ្នក 10 វិនាទី", d: "រកកន្លែងស្ងាត់ ហើយនិយាយធម្មតាឲ្យច្បាស់", s: { talk: 1, under: ["*ថត"] } },
        { t: "បើក Voice Cloning ក្នុង kiritts.com", d: "នេះជាកន្លែងសម្រាប់បង្កើតសំឡេងដូចរបស់អ្នក", s: { u: "kiritts.com", btn: ["*Voice Cloning"] } },
        { t: "ដាក់ File សំឡេងដែលអ្នកបានថតចូល", d: "រង់ចាំរហូតដល់វាដាក់ចូលរួច", s: { u: "kiritts.com", frame: "File សំឡេងរបស់អ្នក" } },
        { t: "ដាក់អក្សរ ហើយស្ដាប់សំឡេងថ្មី", d: "បើមិនទាន់ដូចសំឡេងអ្នក ថតម្ដងទៀតឲ្យច្បាស់ជាងមុន", s: { u: "kiritts.com", form: [["អក្សរ", "សួស្ដីបង! ថ្ងៃនេះ..."]], talk: 1 } },
      ] },
      { id: "capcut", icon: "play", title: "ដាក់សំឡេងក្នុងវីដេអូ ដោយ CapCut", lessons: [11], steps: [
        { t: "បើក CapCut ហើយដាក់វីដេអូរបស់អ្នកចូល", d: "បើក Project ថ្មី រួចជ្រើសវីដេអូ", s: { h: "CapCut", file: "vid" } },
        { t: "ដាក់ File សំឡេង MP3 ចូល", d: "ប្រើ File ដែលអ្នកបានទាញយកពី KiriTTS", s: { h: "CapCut", talk: 1, under: ["*MP3"] } },
        { t: "តម្រឹមរូបឲ្យត្រូវនឹងសំឡេង", d: "សំឡេងនិយាយអំពីអ្វី ត្រូវបង្ហាញរូបអំពីរឿងនោះ", s: { h: "CapCut", file: "vid", talk: 0 } },
        { t: "បន្ថយសំឡេងភ្លេង", d: "ដើម្បីឲ្យអ្នកមើលស្ដាប់ឮសំឡេងនិយាយច្បាស់", s: { h: "ភ្លេង", btn: ["*បន្ថយសំឡេង"] } },
      ] },
    ] },
    { group: "ឯកសារ", fix: ["លេខ ឬព័ត៌មានខុស", "ប្រាប់វាថាខុសត្រង់ណា ហើយឲ្យកែ។"], items: [
      { id: "read", icon: "book", title: "ឲ្យ Claude អានឯកសារ ហើយសង្ខេប", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ហើយចុច New chat", d: "ឆាតថ្មីជួយកុំឲ្យវាច្រឡំជាមួយរឿងមុន", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ចុច + ហើយជ្រើសឯកសាររបស់អ្នក", d: "ដាក់បានទាំង PDF, Word ឬរូបថតក្រដាស", s: { u: "claude.ai", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "សុំឲ្យវាសង្ខេបឯកសារនោះ", d: "ចម្លងសារនេះទៅដាក់ រួចចុចផ្ញើ", copy: "សូមអានឯកសារនេះ ហើយសង្ខេបជា 5 ចំណុច ជាភាសាខ្មែរងាយៗ។ ដាក់លេខទំព័រក្រោយចំណុចនីមួយៗ។ អ្វីដែលមិនមានក្នុងឯកសារ កុំបន្ថែម។", s: { u: "claude.ai", file: "doc", box: "សូមសង្ខេបជា 5 ចំណុច...", send: 1 } },
        { t: "អានចម្លើយ ហើយសួរបន្តពីអ្វីដែលចង់ដឹង", d: "ដូចជា «ចំណុចទី 2 នៅទំព័រណា?»", s: { u: "claude.ai", ai: "1. ... (ទំព័រ 2)" } },
      ] },
      { id: "translate-file", icon: "chat", title: "បកប្រែឯកសារទាំងមូលជាខ្មែរ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [3], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ហើយចុច New chat", d: "ប្រើ ChatGPT ឬ Gemini ក៏បកប្រែបានដែរ", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ចុច + ហើយជ្រើសឯកសារដែលចង់បកប្រែ", d: "ដាក់បានទាំង PDF, Word ឬរូបថតក្រដាស ដូចជា លិខិតសាលា", s: { u: "claude.ai", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់វាថាចង់ឲ្យបកប្រែបែបណា", d: "ចម្លងសារនេះទៅដាក់ រួចចុចផ្ញើ", copy: "សូមបកប្រែឯកសារនេះជាភាសាខ្មែរ ឲ្យងាយយល់។ ធ្វើជាតារាង 2 ខាង៖ អង់គ្លេសដើម និងខ្មែរ។ លេខ ថ្ងៃខែ និងឈ្មោះ ទុកឲ្យដូចដើម។ ពាក្យពិបាក ពន្យល់ខាងក្រោម។ រួចធ្វើជា File Word។", s: { u: "claude.ai", file: "doc", box: "សូមបកប្រែឯកសារនេះ...", send: 1 } },
        { t: "មើលលេខ ថ្ងៃខែ និងឈ្មោះ ធៀបនឹងឯកសារដើម", d: "បើប្រយោគណាមិនយល់ សួរវាឲ្យពន្យល់ប្រយោគនោះម្ដងទៀត", s: { u: "claude.ai", ai: "The fee is $12. = ថ្លៃ 12 ដុល្លារ។" } },
        { t: "ចុច Download ដើម្បីរក្សាទុក File Word", d: "បើវាមិនឲ្យ File ទេ ចម្លងអក្សរទៅដាក់ក្នុង Word ឬ Google Docs", s: { u: "claude.ai", file: "doc", under: ["*Download"] } },
      ] },
      { id: "minutes", icon: "users", title: "ប្ដូរកំណត់ត្រាប្រជុំ ទៅជាឯកសារ Word", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://claude.ai", steps: [
        { t: "កត់អ្វីដែលគេនិយាយក្នុងប្រជុំ", d: "សរសេរខ្លីៗក្នុងទូរសព្ទក៏បាន ឬថតរូបក្រដាសដែលអ្នកកត់", s: { file: "doc" } },
        { t: "បើក claude.ai ហើយដាក់កំណត់ត្រានោះចូល", d: "ចុច New chat រួចបិទភ្ជាប់អក្សរ ឬចុច + ដើម្បីដាក់រូប", s: { u: "claude.ai", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "សុំឲ្យវារៀបចំជា File Word", d: "ចម្លងសារនេះទៅដាក់ រួចចុចផ្ញើ", copy: "នេះជាកំណត់ត្រាប្រជុំរបស់ខ្ញុំ។ សូមរៀបចំជា File Word ជាភាសាខ្មែរ៖ អ្នកណាចូលរួម យើងបានសម្រេចអ្វី និងតារាងការងារ ដែលមាន អ្នកធ្វើ និងត្រឹមថ្ងៃណា។ អ្វីដែលខ្ញុំមិនបានកត់ កុំបន្ថែម។", s: { u: "claude.ai", box: "សូមរៀបចំជា File Word...", send: 1 } },
        { t: "អានឈ្មោះ និងថ្ងៃខែ រួចចុច Download", d: "បើត្រឹមត្រូវហើយ ផ្ញើ File នោះឲ្យក្រុមរបស់អ្នកបាន", s: { u: "claude.ai", file: "doc", under: ["*Download"] } },
      ] },
      { id: "excel", fix: [["វាមិនធ្វើ File ឲ្យ", "បើក Settings រួច Capabilities ហើយបើក Code execution and file creation។"]], icon: "chart", title: "ឲ្យ Claude ធ្វើ File Excel", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ហើយចុច New chat", d: "ឆាតថ្មីជួយកុំឲ្យវាច្រឡំជាមួយរឿងមុន", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ប្រាប់វាថាចង់បានតារាងអ្វី", d: "ចម្លងគំរូនេះ ប្ដូរជារឿងហាងរបស់អ្នក រួចចុចផ្ញើ", copy: "សូមធ្វើ File Excel កត់ចំណូលចំណាយ សម្រាប់ហាងសាប៊ូ។ មាន ថ្ងៃខែ មុខទំនិញ ចំណូល ចំណាយ និងលុយនៅសល់ ដែលគិតដោយខ្លួនឯង។ បូកសរុបប្រចាំខែ។", s: { u: "claude.ai", box: "សូមធ្វើ File Excel...", send: 1 } },
        { t: "រង់ចាំវាធ្វើ ហើយបើក File មើល", d: "សាកវាយលេខងាយៗ ដើម្បីដឹងថាវាបូកត្រូវ", s: { u: "claude.ai", file: "xls" } },
        { t: "ចុច Download ដើម្បីរក្សាទុក File", d: "បន្ទាប់មក បើកវាក្នុង Excel ឬ Google Sheets", s: { u: "claude.ai", file: "xls", under: ["*Download"] } },
      ] },
      { id: "slides", icon: "play", title: "ឲ្យ Gemini ធ្វើស្លាយ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://gemini.google.com", steps: [
        { t: "ចុច Add files ហើយជ្រើស Canvas", d: "Canvas ជាកន្លែងដែល Gemini ធ្វើស្លាយឲ្យយើងមើល", s: { u: "gemini.google.com", menu: ["Upload files", "*Canvas"], box: "" } },
        { t: "ប្រាប់វាថាចង់បានស្លាយអំពីអ្វី", d: "ចម្លងគំរូនេះ ប្ដូរជារឿងរបស់អ្នក រួចចុច Submit", copy: "សូមធ្វើស្លាយ 5 ទំព័រ ណែនាំសាប៊ូធ្វើដោយដៃរបស់ខ្ញុំ៖ ហាងយើង ផលិតផល ហេតុអ្វីគេចូលចិត្ត តម្លៃ និងរបៀបទិញ។ 1 ទំព័រ មិនលើស 3 ចំណុច។", s: { u: "gemini.google.com", box: "សូមធ្វើស្លាយ 5 ទំព័រ...", send: 1 } },
        { t: "មើលស្លាយ ហើយប្រាប់វាកន្លែងដែលចង់កែ", d: "ដូចជា «ទំព័រទី 2 អក្សរច្រើនពេក សូមកាត់»", s: { u: "gemini.google.com", file: "deck" } },
        { t: "ចុច Share & export ដើម្បីយកទៅប្រើ", d: "ជ្រើស Export to Slides ដើម្បីកែបន្ត ឬជ្រើស PDF ដើម្បីផ្ញើឲ្យគេ", s: { u: "gemini.google.com", file: "deck", under: ["*Share & export"] } },
      ] },
    ] },
    { group: "ការងារ និងអាជីវកម្ម", fix: ["ចម្លើយមិនត្រូវនឹងហាងយើង", "ប្រាប់វាបន្ថែម៖ លក់អ្វី តម្លៃប៉ុន្មាន ដឹកទៅណា។"], items: [
      { id: "project", icon: "users", title: "បង្កើតអ្នកជួយការងារក្នុង Claude", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [8], url: "https://claude.ai", steps: [
        { t: "ចុច Projects នៅរបារខាងឆ្វេង", d: "Project ដូចជាថតមួយ ដែលទុករឿងហាងរបស់អ្នក", s: { u: "claude.ai", side: ["+ New chat", "*Projects"], box: "" } },
        { t: "ចុច + New Project ហើយដាក់ឈ្មោះ", d: "ដូចជា «ហាងសាប៊ូខ្ញុំ»", s: { u: "claude.ai", h: "Projects", btn: ["*+ New Project"] } },
        { t: "ចុច Set project instructions", d: "បិទភ្ជាប់ព័ត៌មានហាងរបស់អ្នក រួចចុច Save instructions", copy: "អ្នកជួយឆ្លើយអតិថិជនហាងសាប៊ូ។ សាប៊ូម្លិះ 3 ដុល្លារ។ ដឹកក្នុងភ្នំពេញ 1 ដុល្លារ ខេត្ត 2 ដុល្លារ។ ហៅអតិថិជនថា «បង»។ ឆ្លើយខ្លី 2 ប្រយោគ។ បើមិនដឹង សរសេរថា «សុំសួរម្ចាស់ហាងសិន»។", s: { u: "claude.ai", form: [["Set project instructions", "អ្នកជួយឆ្លើយអតិថិជន..."]], btn: ["*Save instructions"] } },
        { t: "ចុច + ដើម្បីដាក់ឯកសារបន្ថែម", d: "ដូចជា បញ្ជីតម្លៃ ឬរបៀបដឹកជញ្ជូន", s: { u: "claude.ai", file: "doc", under: ["*+ ដាក់ឯកសារ"] } },
        { t: "សាកសួរវា ដូចអតិថិជនសួរអ្នក", d: "មើលថាវាឆ្លើយតម្លៃ និងថ្លៃដឹកត្រូវឬអត់", copy: "សាប៊ូម្លិះថ្លៃប៉ុន្មាន? ដឹកទៅសៀមរាបបានទេ?", s: { u: "claude.ai", me: "សាប៊ូម្លិះថ្លៃប៉ុន្មាន?", ai: "បង! 1 ដុំ 3 ដុល្លារ..." } },
      ] },
      { id: "app", icon: "tool", title: "បង្កើត App តូច មិនបាច់សរសេរកូដ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [8], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ហើយចុច New chat", d: "ឆាតថ្មីជួយកុំឲ្យវាច្រឡំជាមួយរឿងមុន", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ប្រាប់វាថាចង់បាន App សម្រាប់ធ្វើអ្វី", d: "ចម្លងគំរូនេះទៅដាក់ រួចចុចផ្ញើ", copy: "សូមបង្កើត App តូច 1 សម្រាប់គិតចំណេញ។ ខ្ញុំវាយ ថ្លៃដើម តម្លៃលក់ និងចំនួន។ បង្ហាញចំណេញក្នុង 1 ចំណេញសរុប និងភាគរយ។ ភាសាខ្មែរ អក្សរធំ ប្រើលើទូរសព្ទស្រួល។", s: { u: "claude.ai", box: "សូមបង្កើត App តូច 1...", send: 1 } },
        { t: "សាកចុចប្រើ App នោះភ្លាម", d: "App នឹងបើកនៅក្បែរឆាត", s: { u: "claude.ai", file: "app" } },
        { t: "បើចង់កែ និយាយប្រាប់វាធម្មតា", d: "មិនបាច់ចេះសរសេរកូដទេ", copy: "ធ្វើអក្សរធំជាងនេះ", s: { u: "claude.ai", file: "app", box: "ធ្វើអក្សរធំជាងនេះ", send: 1 } },
      ] },
      { id: "gmail", icon: "link", title: "ភ្ជាប់ Gmail ជាមួយ Claude", note: "មិនអស់លុយ មានចំនួនកំណត់ · លើកុំព្យូទ័រ", lessons: [8], url: "https://claude.ai", steps: [
        { t: "ក្នុងឆាត ចុច + រួចចុច Connectors", d: "Connectors ជាកន្លែងភ្ជាប់ Claude ជាមួយ App ផ្សេង", s: { u: "claude.ai", menu: ["Add files", "*Connectors"], box: "", add: 1 } },
        { t: "ចុច Manage connectors ហើយរក Gmail", d: "ចុច + រួចចុច Connect", s: { u: "claude.ai", h: "Gmail", btn: ["*Connect"] } },
        { t: "ចូលគណនី Google ហើយចុចអនុញ្ញាត", d: "ប្រើគណនីដែលមានអ៊ីមែលដែលអ្នកចង់ឲ្យវាអាន", s: { u: "accounts.google.com", h: "សុខា · Gmail", btn: ["*Continue", "Cancel"] } },
        { t: "សួរវាអំពីអ៊ីមែលរបស់អ្នក", d: "វាសរសេរចម្លើយទុកឲ្យ ហើយអ្នកអានសិន ទើបផ្ញើ", copy: "សូមមើលអ៊ីមែល 3 ថ្ងៃចុងក្រោយ។ ប្រាប់ខ្ញុំជាភាសាខ្មែរ៖ អ៊ីមែលណាត្រូវឆ្លើយ ហើយគេចង់បានអ្វី។ សរសេរចម្លើយទុកឲ្យខ្ញុំមើលសិន កុំទាន់ផ្ញើ។", s: { u: "claude.ai", me: "អ៊ីមែលណាត្រូវឆ្លើយមុន?", ai: "មាន 2 ត្រូវឆ្លើយថ្ងៃនេះ..." } },
      ] },
      { id: "calendar", icon: "clock", title: "ឲ្យ Claude ដាក់ការណាត់ក្នុងប្រតិទិន", note: "មិនអស់លុយ មានចំនួនកំណត់ · លើកុំព្យូទ័រ", lessons: [8], url: "https://claude.ai", steps: [
        { t: "ភ្ជាប់ Claude ជាមួយ Google Calendar", d: "ធ្វើដូចពេលភ្ជាប់ Gmail តែរកពាក្យ Google Calendar", s: { u: "claude.ai", h: "Google Calendar", btn: ["*Connect"] } },
        { t: "ប្រាប់វាអំពីការណាត់របស់អ្នក", d: "ប្រាប់ថ្ងៃ ម៉ោង និងរឿងដែលត្រូវធ្វើ", copy: "សូមដាក់ក្នុងប្រតិទិន៖ ថ្ងៃសុក្រ ម៉ោង 2 រសៀល យកសាប៊ូ 50 ដុំ ទៅឲ្យបងសុខា។ រំលឹកខ្ញុំ 1 ម៉ោងមុន។", s: { u: "claude.ai", box: "សូមដាក់ក្នុងប្រតិទិន...", send: 1 } },
        { t: "អានអ្វីដែលវានឹងដាក់ មុនចុចយល់ព្រម", d: "មើលថាថ្ងៃ និងម៉ោងត្រឹមត្រូវ", s: { u: "claude.ai", ai: "ថ្ងៃសុក្រ ម៉ោង 2 រសៀល", under: ["*Allow"] } },
        { t: "បើក Google Calendar ដើម្បីមើលការណាត់", d: "ការណាត់នោះនឹងមានក្នុងទូរសព្ទអ្នកដែរ", s: { u: "calendar.google.com", h: "ថ្ងៃសុក្រ", btn: ["2:00 PM · យកសាប៊ូ 50 ដុំ"] } },
      ] },
      { id: "week", icon: "chart", title: "ឲ្យ Claude គិត Post 7 ថ្ងៃ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [9], url: "https://claude.ai", steps: [
        { t: "បើក Project ហាងរបស់អ្នកក្នុង Claude", d: "បើមិនទាន់មាន Project ចុច New chat ក៏បាន", s: { u: "claude.ai", side: ["+ New chat", "*Projects"], box: "" } },
        { t: "សុំឲ្យវាធ្វើតារាង Post 7 ថ្ងៃ", d: "ចម្លងគំរូនេះ ប្ដូរជាហាងរបស់អ្នក រួចចុចផ្ញើ", copy: "សូមធ្វើតារាង Post 7 ថ្ងៃ សម្រាប់ហាងសាប៊ូ។ ប្រាប់ថា ថ្ងៃណា បង្ហោះអ្វី ហើយប្រយោគដំបូងសរសេរដូចម្ដេច។ កុំលក់រាល់ថ្ងៃ។", s: { u: "claude.ai", box: "សូមធ្វើតារាង Post 7 ថ្ងៃ...", send: 1 } },
        { t: "អានម្ដងមួយថ្ងៃ ហើយប្រាប់វាឲ្យកែ", d: "ដូចជា «ថ្ងៃទី 3 សូមប្ដូរជារឿងអតិថិជន»", s: { u: "claude.ai", file: "xls" } },
        { t: "ចុច Copy ដើម្បីចម្លងទុក", d: "ដាក់ក្នុង Notes ឬ Google Sheets ងាយមើលរាល់ថ្ងៃ", s: { u: "claude.ai", file: "xls", under: ["*Copy"] } },
      ] },
      { id: "script", icon: "mic", title: "ឲ្យ ChatGPT សរសេរសាច់រឿងវីដេអូ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [9], url: "https://chatgpt.com", steps: [
        { t: "បើក ChatGPT ហើយចុច New chat", d: "ជ្រើសរឿង 1 ដែលអ្នកចង់ថតជាវីដេអូ", s: { u: "chatgpt.com", side: ["*+ New chat", "Images"], box: "" } },
        { t: "សុំឲ្យវាសរសេរសាច់រឿងវីដេអូ", d: "ចម្លងគំរូនេះ ប្ដូរជារឿងរបស់អ្នក រួចចុចផ្ញើ", copy: "សូមសរសេរសាច់រឿងវីដេអូ 30 វិនាទី អំពីរបៀបទុកសាប៊ូកុំឲ្យឆាប់រលាយ។ ធ្វើជាតារាង 2 ខាង៖ បង្ហាញអ្វី និយាយអ្វី។ 3 វិនាទីដំបូងជាសំណួរ។ ប្រើពាក្យខ្មែរនិយាយធម្មតា ប្រយោគខ្លីៗ។", s: { u: "chatgpt.com", box: "សូមសរសេរសាច់រឿងវីដេអូ...", send: 1 } },
        { t: "អានឮៗ ហើយមើលម៉ោងថាប៉ុន្មានវិនាទី", d: "បើវែងជាង 30 វិនាទី សុំឲ្យវាកាត់ឲ្យខ្លី", s: { u: "chatgpt.com", ai: "ហេតុអ្វីសាប៊ូបងឆាប់រលាយ?" } },
        { t: "ថតវីដេអូដោយទូរសព្ទរបស់អ្នក", d: "ថតម្ដងមួយកន្លែង តាមតារាងដែលវាសរសេរឲ្យ", s: { file: "vid", under: ["*ថត"] } },
      ] },
      { id: "together", icon: "users", title: "ឲ្យ AI ទាំង 3 ធ្វើការជាមួយគ្នា", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [10], steps: [
        { t: "សុំឲ្យ Claude សរសេរ Prompt ចំនួន 2", d: "Prompt 1 សម្រាប់ ChatGPT និង 1 ទៀតសម្រាប់ Gemini", copy: "ខ្ញុំចង់លក់សាប៊ូម្លិះថ្មី ចុងសប្ដាហ៍នេះ។ អ្នកជាមេក្រុម។ សូមរៀបផែនការខ្លី រួចសរសេរ Prompt 1 ឲ្យ ChatGPT ធ្វើរូបផ្ទាំងផ្សាយ និង Prompt 1 ឲ្យ Gemini ធ្វើរូបផលិតផល។ ឲ្យរូបទាំង 2 ស្ទីលដូចគ្នា។", s: { u: "claude.ai", ai: "Prompt ទី 1... Prompt ទី 2...", under: ["*Copy"] } },
        { t: "យក Prompt ទី 1 ទៅបិទភ្ជាប់ក្នុង ChatGPT", d: "វានឹងធ្វើរូបផ្ទាំងផ្សាយ រួចចុច Download", s: { u: "chatgpt.com", file: "img", under: ["*Download"] } },
        { t: "យក Prompt ទី 2 ទៅបិទភ្ជាប់ក្នុង Gemini", d: "ដាក់រូបផលិតផលពិតរបស់អ្នកជាមួយ រួចចុច Download", s: { u: "gemini.google.com", file: "img", under: ["*Download full size"] } },
        { t: "ដាក់រូបទាំង 2 ចូលក្នុង Claude", d: "ឲ្យវាមើលថារូបទាំង 2 ត្រូវគ្នា ហើយសរសេរ Post ឲ្យ", copy: "នេះជារូប 2 ដែល ChatGPT និង Gemini ធ្វើ។ សូមពិនិត្យថាស្ទីលត្រូវគ្នាទេ។ បន្ទាប់មក សរសេរ Post 1 និងចម្លើយខ្លី 3 សម្រាប់អតិថិជនដែលសួរតម្លៃ។", s: { u: "claude.ai", add: 1, file: "img", box: "នេះជារូប 2..." } },
        { t: "អាន Post ម្ដងទៀត ហើយយកទៅបង្ហោះ", d: "មើលតម្លៃ និងឈ្មោះទំនិញឲ្យត្រូវសិន", s: { u: "claude.ai", ai: "Post របស់អ្នក...", under: ["*Copy"] } },
      ] },
      { id: "chrome", icon: "link", title: "ឲ្យ Claude ចុចលើ Website ជំនួសអ្នក", note: "ត្រូវបង់លុយ Claude · Chrome លើកុំព្យូទ័រ", lessons: [10], url: "https://claude.com/chrome", steps: [
        { t: "បើក Chrome លើកុំព្យូទ័រ ហើយចូល claude.com/chrome", d: "ប្រើលើទូរសព្ទមិនបានទេ ហើយត្រូវមានគណនី Claude ដែលបង់លុយ", s: { u: "*claude.com/chrome", h: "Claude in Chrome" } },
        { t: "ចុច Add to Chrome រួចចូលគណនី Claude", d: "វានឹងនាំអ្នកទៅ Chrome Web Store ដើម្បីដំឡើង", s: { u: "chromewebstore.google.com", h: "Claude", btn: ["*Add to Chrome"] } },
        { t: "ចុចរូប Claude នៅខាងលើ Chrome", d: "បើរកមិនឃើញ ចុចរូបបំណែកផ្គុំ រួចចុចដែកគោលនៅជាប់ឈ្មោះ Claude", s: { menu: ["*Claude"], box: "សរសេរនៅទីនេះ" } },
        { t: "ជ្រើស Manually approve", d: "នៅជាប់ប្រអប់សរសេរ។ ជ្រើសបែបនេះ វានឹងសួរអ្នកសិន មុនធ្វើម្ដងៗ", s: { menu: ["*Manually approve", "Automatically approve"], box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់ការងារដែលអ្នកចង់ឲ្យវាធ្វើ", d: "ពេលវាសួរ អានសិន រួចចុច Allow បើអ្នកយល់ព្រម ឬ Deny បើមិនយល់ព្រម", copy: "សូមបើក gemini.google.com ហើយឲ្យវាធ្វើរូបសាប៊ូម្លិះ 1 ដុំ ដាក់លើតុឈើ ពន្លឺពេលព្រឹក។", s: { me: "សូមបើក gemini.google.com...", btn: ["*Allow", "Deny"] } },
      ] },
    ] },
  ];
}
