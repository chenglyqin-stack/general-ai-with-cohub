// ធ្វើតាមជំហាន — step-by-step guides, one drawn screen per step.
// Guide: { id, icon, title, note, lessons, url, steps, fix }; fix and a group's fix: [problem, answer]
// Step:  { t: what to do, d: detail, s: screen, copy: text to copy }
// Screen (drawn by assets/guides.js); a label starting with * is the thing to press:
//   u address · side sidebar · h heading · btn buttons · form [label, value] · menu pop-up menu
//   me / ai chat bubbles · file img|vid|xls|doc|app|deck, under = buttons below it
//   box text in the chat box · add / mic / send = 1 marks that button to press
{
  const HI = "សួស្ដី! សូមឆ្លើយជាភាសាខ្មែរ";
  const hello = u => ({ t: "សាកសួរវា", d: "វាឆ្លើយជាខ្មែរ មានន័យថារួចរាល់ហើយ", copy: HI, s: { u, me: HI, ai: "សួស្ដី! ថ្ងៃនេះ ឲ្យខ្ញុំជួយអ្វី?" } });
  // The student does not know how to write a prompt: Claude or Gemini writes it, then copy and paste.
  const writer = (id, icon, title, lessons, copy, idea, out, to, u, file) => ({
    id, icon, title, note: "មិនអស់លុយ មានចំនួនកំណត់", lessons, steps: [
      { t: "បើក Claude ឬ Gemini", d: "claude.ai ឬ gemini.google.com", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "សរសេរនៅទីនេះ" } },
      { t: "ចម្លងសារនេះ ទៅដាក់ ហើយផ្ញើ", d: "ប្ដូរពាក្យក្នុង [ ] ទៅជារឿងរបស់អ្នក", copy, s: { u: "claude.ai", box: idea, send: 1 } },
      { t: "ចុច Copy យក Prompt", d: "មិនទាន់ចូលចិត្ត? ប្រាប់វាឲ្យកែសិន", s: { u: "claude.ai", ai: out, under: ["*Copy"] } },
      { t: `បិទភ្ជាប់ក្នុង ${to}`, d: "ចុចឲ្យជាប់ក្នុងប្រអប់ រួចចុច Paste ហើយផ្ញើ", s: { u, menu: ["*Paste"], box: "", hotbox: 1 } },
      { t: "មើលលទ្ធផល", d: "ចង់កែ ប្រាប់វាម្ដង 1 ចំណុច", s: { u, ...file } },
    ],
  });

  COHUB.guides = [
    { group: "បើកគណនី", items: [
      { id: "chatgpt", fix: [["រកអ៊ីមែលបញ្ជាក់មិនឃើញ", "មើលក្នុង Spam។ នៅតែគ្មាន ចុចផ្ញើម្ដងទៀត។"], ["ចូលម្ដងទៀតមិនបាន", "ចូលតាមវិធីដដែល។ បើកដោយ Google ត្រូវចូលដោយ Google។"]], icon: "key", title: "បើកគណនី ChatGPT", note: "មិនអស់លុយ", lessons: [1], url: "https://chatgpt.com", steps: [
        { t: "បើក chatgpt.com", d: "លើទូរសព្ទ ប្រើ App ChatGPT ក៏បាន", s: { u: "*chatgpt.com", h: "ChatGPT" } },
        { t: "ចុច Sign up", s: { u: "chatgpt.com", h: "ChatGPT", btn: ["Log in", "*Sign up"] } },
        { t: "ជ្រើស Google ឬវាយអ៊ីមែល", d: "ប្រើ Google លឿនជាង", s: { u: "chatgpt.com", h: "បង្កើតគណនី", btn: ["*Continue with Google", "Email address"] } },
        { t: "បំពេញឈ្មោះ និងថ្ងៃខែឆ្នាំកំណើត", d: "ដាក់ឲ្យត្រូវនឹងការពិត", s: { u: "chatgpt.com", form: [["ឈ្មោះ", "សុខា"], ["ថ្ងៃខែឆ្នាំកំណើត", "01 / 01 / 2000"]], btn: ["*Continue"] } },
        hello("chatgpt.com"),
      ] },
      { id: "gemini", fix: [["វាមិនឲ្យចូល", "សាកប្រើ Gmail ផ្ទាល់ខ្លួន កុំប្រើអ៊ីមែលសាលា ឬក្រុមហ៊ុន។"]], icon: "key", title: "ចូលប្រើ Gemini", note: "មិនអស់លុយ · ប្រើ Gmail ដែលមានស្រាប់", lessons: [1], url: "https://gemini.google.com", steps: [
        { t: "បើក gemini.google.com", d: "លើទូរសព្ទ ប្រើ App Gemini ក៏បាន", s: { u: "*gemini.google.com", h: "Gemini" } },
        { t: "ចុច Sign in", d: "នៅខាងលើស្ដាំ", s: { u: "gemini.google.com", top: "*Sign in", h: "Gemini" } },
        { t: "ជ្រើសគណនី Google របស់អ្នក", s: { u: "accounts.google.com", h: "ជ្រើសគណនី", btn: ["*សុខា · Gmail", "គណនីផ្សេង"] } },
        hello("gemini.google.com"),
      ] },
      { id: "claude", fix: [["មិនទទួលបានលេខកូដ SMS", "ជ្រើស +855 ហើយវាយលេខដោយមិនដាក់ 0 ខាងមុខ។"], ["រកអ៊ីមែលពី Claude មិនឃើញ", "មើលក្នុង Spam។"]], icon: "key", title: "បើកគណនី Claude", note: "មិនអស់លុយ · 18 ឆ្នាំឡើង", lessons: [1], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai", d: "លើទូរសព្ទ ប្រើ App Claude ក៏បាន", s: { u: "*claude.ai", h: "Claude" } },
        { t: "ចុច Continue with Google", d: "ឬវាយអ៊ីមែល រួចចុច Link ដែលគេផ្ញើមក", s: { u: "claude.ai", h: "Claude", btn: ["*Continue with Google", "Continue with email"] } },
        { t: "បញ្ជាក់លេខទូរសព្ទ បើវាសួរ", d: "ដាក់លេខកូដដែលទទួលតាម SMS", s: { u: "claude.ai", form: [["លេខទូរសព្ទ", "+855 ..."], ["លេខកូដ SMS", "• • • • • •"]], btn: ["*Continue"] } },
        hello("claude.ai"),
      ] },
      { id: "safe", icon: "shield", title: "4 យ៉ាងនេះ កុំដាក់ចូល AI", lessons: [1], never: [
        ["ពាក្យសម្ងាត់ និងលេខកូដ", "រួមទាំងលេខកូដ OTP ដែលផ្ញើមកតាម SMS"],
        ["ព័ត៌មានធនាគារ", "លេខកាត លេខ PIN និងរូបថតគណនី"],
        ["អត្តសញ្ញាណប័ណ្ណ", "របស់អ្នក ឬរបស់អតិថិជន រួមទាំងរូបថត"],
        ["ព័ត៌មានអតិថិជន", "ឈ្មោះពេញ លេខទូរសព្ទ និងអាសយដ្ឋាន"],
      ], instead: ["សួរបែបនេះវិញ", "សរសេរសារទៅអតិថិជនម្នាក់ ថាទំនិញមកដល់យឺត 2 ថ្ងៃ។ សូមទុកកន្លែង [ឈ្មោះ] ឲ្យខ្ញុំបំពេញ។"] },
    ] },
    { group: "សួរ AI", fix: ["វាឆ្លើយជាភាសាអង់គ្លេស", "សរសេរបន្ថែម៖ «សូមឆ្លើយជាភាសាខ្មែរ»។"], items: [
      writer("prompt", "lightbulb", "មិនចេះសរសេរ Prompt? ឲ្យ AI សរសេរឲ្យ", [2],
        "ខ្ញុំមិនចេះសរសេរ Prompt ទេ។ ខ្ញុំចង់ឲ្យ AI ជួយ៖ [សរសេរ Post លក់សាប៊ូ]។ សូមសួរខ្ញុំ 3 សំណួរសិន រួចសរសេរ Prompt 1 ដែលខ្ញុំអាចចម្លងយកទៅប្រើបានភ្លាម។",
        "ខ្ញុំមិនចេះសរសេរ Prompt ទេ...", "Prompt របស់អ្នក៖ ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ...", "AI ដែលអ្នកចង់ប្រើ", "chatgpt.com", { ai: "នេះជា Post របស់អ្នក..." }),
      { id: "ask", icon: "chat", title: "សរសេរ Prompt ដោយខ្លួនឯង", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [2, 3], steps: [
        { t: "បើកឆាតថ្មី", d: "ក្នុង ChatGPT, Gemini ឬ Claude", s: { u: "claude.ai", side: ["*+ New chat"], box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់ 5 យ៉ាង", d: "អ្នកជាអ្នកណា ចង់បានអ្វី សម្រាប់អ្នកណា ត្រូវចាំអ្វី ចេញមកបែបណា", copy: "ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ នៅភ្នំពេញ។ សូមសរសេរ Post Facebook 3 សម្រាប់ស្ត្រីអាយុ 25 ដល់ 40 ឆ្នាំ។ និយាយរាក់ទាក់ កុំអួតហួសពិត។ មួយ Post មិនលើស 2 ប្រយោគ។", s: { u: "claude.ai", box: "ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ...", hotbox: 1 } },
        { t: "ចុចផ្ញើ", s: { u: "claude.ai", box: "ខ្ញុំលក់សាប៊ូធ្វើដោយដៃ...", send: 1 } },
        { t: "មិនទាន់ចូលចិត្ត? សួរបន្ត", d: "ប្រាប់វាម្ដង 1 ចំណុច", copy: "ឲ្យខ្លីជាងនេះ ហើយនិយាយឲ្យរាក់ទាក់ជាងនេះ", s: { u: "claude.ai", ai: "នេះជា Post ទី 1...", me: "ឲ្យខ្លីជាងនេះ", flip: 1 } },
      ] },
      { id: "photo", icon: "search", title: "ថតរូប ហើយសួរ AI", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [3], steps: [
        { t: "ថតរូបឲ្យច្បាស់", d: "ឧ. សៀវភៅណែនាំ ស្លាក ឬម៉ឺនុយ", s: { file: "img", under: ["*ថតរូប"] } },
        { t: "ចុច + ហើយដាក់រូប", d: "ក្នុង ChatGPT ឬ Gemini", s: { u: "chatgpt.com", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "សួរជាភាសាខ្មែរ ហើយផ្ញើ", copy: "សូមប្រាប់ជាភាសាខ្មែរងាយៗ៖ ក្នុងរូបនេះសរសេរអ្វី ហើយខ្ញុំត្រូវធ្វើអ្វី?", s: { u: "chatgpt.com", file: "img", box: "ក្នុងរូបនេះសរសេរអ្វី?", send: 1 } },
        { t: "អាន ហើយសួរបន្ត", s: { u: "chatgpt.com", ai: "ក្នុងរូបនេះសរសេរថា..." } },
      ] },
      { id: "talk", fix: [["វាស្ដាប់ខ្មែរមិនច្បាស់", "និយាយយឺតៗ ប្រយោគខ្លីៗ ឬវាយអក្សរជំនួស។"]], icon: "mic", title: "និយាយផ្ទាល់ជាមួយ AI", note: "មិនអស់លុយ មានចំនួនកំណត់ · លើទូរសព្ទ", lessons: [1, 5], steps: [
        { t: "បើក App លើទូរសព្ទ", d: "ChatGPT ឬ Gemini", s: { h: "App លើទូរសព្ទ", btn: ["*ChatGPT", "Gemini"] } },
        { t: "ចុចប៊ូតុងនិយាយផ្ទាល់", d: "ChatGPT៖ Voice · Gemini៖ Live", s: { box: "សរសេរនៅទីនេះ", mic: 1 } },
        { t: "ចុចអនុញ្ញាតឲ្យប្រើមីក្រូ", d: "វាសួរតែលើកដំបូង", s: { h: "ប្រើ Microphone?", btn: ["*Allow", "Don't allow"] } },
        { t: "និយាយធម្មតា ដូចខលរកគ្នា", d: "ចង់កាត់សួរ ក៏បាន", s: { talk: 1 } },
      ] },
      { id: "search", icon: "link", title: "ឲ្យ ChatGPT រកព័ត៌មានលើអ៊ីនធឺណិត", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [4], url: "https://chatgpt.com", steps: [
        { t: "ចុច +", s: { u: "chatgpt.com", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "ជ្រើស Web search", s: { u: "chatgpt.com", menu: ["Add photos & files", "*Web search"], box: "" } },
        { t: "សរសេរសំណួរ ហើយផ្ញើ", copy: "សូមស្វែងរកហាងលក់សាប៊ូធ្វើដោយដៃ 5 នៅភ្នំពេញ។ ប្រាប់ឈ្មោះ តម្លៃ និងតំណប្រភព។ បើរកមិនឃើញ សូមសរសេរថា «រកមិនឃើញ» កុំទាយ។", s: { u: "chatgpt.com", box: "សូមស្វែងរកហាងលក់សាប៊ូ...", send: 1 } },
        { t: "បើក Sources ហើយអានផ្ទាល់", d: "មើលថ្ងៃខែ និងរកប្រភពទី 2", s: { u: "chatgpt.com", ai: "ខ្ញុំរកឃើញហាង...", under: ["*Sources"] } },
      ] },
      { id: "move", icon: "paperplane", title: "អស់ចំនួន? យកការងារទៅ AI មួយទៀត", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [5], steps: [
        { t: "សុំឲ្យវាសង្ខេប", copy: "សូមសង្ខេបអ្វីដែលយើងបានធ្វើ៖ ខ្ញុំជាអ្នកណា ខ្ញុំចង់បានអ្វី ធ្វើដល់ណា ហើយនៅសល់អ្វី។ ខ្ញុំនឹងយកទៅប្រើក្នុងឆាតថ្មី។", s: { u: "chatgpt.com", box: "សូមសង្ខេបអ្វីដែលយើងបានធ្វើ...", send: 1 } },
        { t: "ចុច Copy", s: { u: "chatgpt.com", ai: "យើងបានធ្វើ Post 2 ហើយ...", under: ["*Copy"] } },
        { t: "បើក AI មួយទៀត ចុច New chat", s: { u: "claude.ai", side: ["*+ New chat"], box: "សរសេរនៅទីនេះ" } },
        { t: "បិទភ្ជាប់ ហើយធ្វើបន្ត", d: "បន្ថែម៖ «សូមធ្វើបន្តពីត្រង់នេះ»", s: { u: "claude.ai", menu: ["*Paste"], box: "", hotbox: 1 } },
      ] },
      { id: "learn", icon: "graduationcap", title: "ឲ្យ AI ធ្វើជាគ្រូរបស់អ្នក", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [5], steps: [
        { t: "បើកឆាតថ្មី", d: "AI មួយណាក៏បាន", s: { u: "gemini.google.com", side: ["*+ New chat"], box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់ថាចង់រៀនអ្វី ហើយផ្ញើ", copy: "សូមធ្វើជាគ្រូរបស់ខ្ញុំ។ ខ្ញុំចង់រៀនភាសាអង់គ្លេស ហើយទើបចាប់ផ្ដើម។ សួរខ្ញុំម្ដង 1 សំណួរ រង់ចាំខ្ញុំឆ្លើយ។ បើខុស ពន្យល់ជាភាសាខ្មែរ។", s: { u: "gemini.google.com", box: "សូមធ្វើជាគ្រូរបស់ខ្ញុំ...", send: 1 } },
        { t: "ឆ្លើយម្ដង 1 សំណួរ", s: { u: "gemini.google.com", ai: "How are you today?", me: "I am fine.", flip: 1 } },
        { t: "ចប់ សុំចំណុចខ្សោយ", copy: "ខ្ញុំនៅខ្សោយត្រង់ណា? ត្រូវរៀនអ្វីបន្ត?", s: { u: "gemini.google.com", ai: "អ្នកត្រូវហាត់បន្ថែម..." } },
      ] },
    ] },
    { group: "រូបភាព", fix: ["អក្សរខ្មែរលើរូបខុស", "សុំរូបគ្មានអក្សរ រួចដាក់អក្សរក្នុង Canva ឬ CapCut។"], items: [
      writer("prompt-image", "lightbulb", "ឲ្យ Claude ឬ Gemini សរសេរ Prompt រូបភាព", [7],
        "ខ្ញុំចង់បង្កើតរូបភាពដោយ AI៖ [សាប៊ូម្លិះលើតុឈើ]។ សូមសរសេរ Prompt រូបភាព 1 ឲ្យខ្ញុំ ដោយប្រាប់ អ្វីក្នុងរូប នៅឯណា ពន្លឺ មុំថត និងទំហំ 4:5។ កុំដាក់អក្សរក្នុងរូប។ ឲ្យតែ Prompt មក ខ្ញុំនឹងចម្លងយកទៅប្រើ។",
        "ខ្ញុំចង់បង្កើតរូបភាពដោយ AI...", "សាប៊ូម្លិះ 1 ដុំ លើតុឈើ ពន្លឺពេលព្រឹក...", "ChatGPT ឬ Gemini", "gemini.google.com", { file: "img" }),
      { id: "image-chatgpt", icon: "star", title: "បង្កើតរូបក្នុង ChatGPT", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [7, 10], url: "https://chatgpt.com", help: "prompt-image", steps: [
        { t: "បើក Images", d: "នៅរបារខាងឆ្វេង។ លើទូរសព្ទ ចុចម៉ឺនុយសិន", s: { u: "chatgpt.com", side: ["+ New chat", "*Images"], box: "" } },
        { t: "ដាក់ Prompt ហើយផ្ញើ", copy: "បង្កើតរូបសាប៊ូក្លិនម្លិះ 1 ដុំ លើតុឈើពណ៌ស្រាល មានផ្កាម្លិះនៅក្បែរ ពន្លឺពេលព្រឹក ថតពីមុខ ទំហំ 4:5 ទុកកន្លែងទំនេរខាងលើ។ កុំដាក់អក្សរ។", s: { u: "chatgpt.com", box: "បង្កើតរូបសាប៊ូក្លិនម្លិះ...", send: 1 } },
        { t: "រង់ចាំ ហើយមើលរូប", d: "ចង់កែ ប្រាប់វាម្ដង 1 ចំណុច", s: { u: "chatgpt.com", file: "img" } },
        { t: "ចុច Download", d: "លើទូរសព្ទ ចុច Save", s: { u: "chatgpt.com", file: "img", under: ["*Download"] } },
      ] },
      { id: "image-gemini", icon: "star", title: "បង្កើតរូបក្នុង Gemini", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [7, 10], url: "https://gemini.google.com", help: "prompt-image", steps: [
        { t: "បើករបារខាងឆ្វេង ហើយចុច Images", s: { u: "gemini.google.com", side: ["+ New chat", "*Images", "Library"], box: "" } },
        { t: "ដាក់ Prompt ហើយចុច Submit", copy: "បង្កើតរូបសាប៊ូក្លិនម្លិះ 1 ដុំ លើតុឈើពណ៌ស្រាល មានផ្កាម្លិះនៅក្បែរ ពន្លឺពេលព្រឹក ថតពីមុខ ទំហំ 4:5។ កុំដាក់អក្សរ។", s: { u: "gemini.google.com", box: "បង្កើតរូបសាប៊ូក្លិនម្លិះ...", send: 1 } },
        { t: "រង់ចាំ ហើយមើលរូប", d: "ចង់កែ ប្រាប់វាម្ដង 1 ចំណុច", s: { u: "gemini.google.com", file: "img" } },
        { t: "ចុច Download full size", s: { u: "gemini.google.com", file: "img", under: ["*Download full size"] } },
      ] },
      { id: "image-edit", icon: "tool", title: "ប្ដូរផ្ទៃខាងក្រោយ រូបផលិតផល", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [7], url: "https://chatgpt.com", steps: [
        { t: "ថតរូបផលិតផល", d: "ថតឲ្យច្បាស់ កន្លែងភ្លឺ", s: { file: "img", under: ["*ថតរូប"] } },
        { t: "បើក ChatGPT ចុច + ដាក់រូប", s: { u: "chatgpt.com", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "ប្រាប់អ្វីប្ដូរ អ្វីមិនប្ដូរ", copy: "ប្ដូរតែផ្ទៃខាងក្រោយ ឲ្យទៅជាតុឈើពណ៌ស្រាល មានពន្លឺពេលព្រឹក។ កុំប្ដូររូបរាង ពណ៌ ឬស្លាករបស់ផលិតផល។ ទំហំ 4:5។", s: { u: "chatgpt.com", file: "img", box: "ប្ដូរតែផ្ទៃខាងក្រោយ...", send: 1 } },
        { t: "មើលធៀបរូបដើម រួច Download", s: { u: "chatgpt.com", file: "img", under: ["*Download"] } },
      ] },
    ] },
    { group: "វីដេអូ", items: [
      writer("prompt-video", "lightbulb", "ឲ្យ Claude ឬ Gemini សរសេរ Prompt វីដេអូ", [7],
        "ខ្ញុំចង់បង្កើតវីដេអូខ្លី 8 វិនាទីដោយ AI៖ [សាប៊ូម្លិះលើតុឈើ មានពពុះហោះ]។ សូមសរសេរ Prompt វីដេអូ 1 ជាភាសាអង់គ្លេស ដោយប្រាប់ អ្វីក្នុងវីដេអូ ចលនា 1 មុំថត ពន្លឺ និងសំឡេង។ ឲ្យតែ Prompt មក ខ្ញុំនឹងចម្លងយកទៅប្រើ។",
        "ខ្ញុំចង់បង្កើតវីដេអូខ្លី...", "A jasmine soap bar on a wooden table...", "Google Flow ឬ Gemini", "labs.google/fx/tools/flow", { file: "vid" }),
      { id: "video-flow", fix: [["ប្រើអស់ចំនួនថ្ងៃនេះ", "រង់ចាំថ្ងៃស្អែក ទើបធ្វើទៀតបាន។"], ["បើកមិនចេញ", "ប្រើ Chrome លើកុំព្យូទ័រ និងគណនី Google អាយុ 18 ឆ្នាំឡើង។"]], icon: "play", title: "បង្កើតវីដេអូក្នុង Google Flow", note: "មិនអស់លុយ មានចំនួនកំណត់ក្នុង 1 ថ្ងៃ · 18 ឆ្នាំឡើង · ល្អបំផុតលើកុំព្យូទ័រ", lessons: [7, 10], url: "https://labs.google/fx/tools/flow", help: "prompt-video", steps: [
        { t: "បើក Google Flow ក្នុង Chrome", d: "ចូលដោយគណនី Google រួចបើក Project ថ្មី", s: { u: "labs.google/fx/tools/flow", h: "Google Flow", btn: ["*+ New project"] } },
        { t: "ចុចឈ្មោះ Model រួចជ្រើស Video", s: { u: "labs.google/fx/tools/flow", menu: ["Image", "*Video"], box: "", pill: "Nano Banana Pro" } },
        { t: "ចង់ចាប់ផ្ដើមពីរូប? ចុច Frames", d: "ដាក់រូបលើ Add start frame។ គ្មានរូប រំលងបាន", s: { u: "labs.google/fx/tools/flow", btn: ["*Frames", "Ingredients"], frame: "+ Add start frame" } },
        { t: "ដាក់ Prompt", copy: "A jasmine soap bar on a light wooden table, small bubbles slowly float up, soft morning light, camera moves in slowly, calm sound.", s: { u: "labs.google/fx/tools/flow", box: "A jasmine soap bar on...", hotbox: 1, pill: "Video" } },
        { t: "ជ្រើសទំហំ ហើយយក 1 វីដេអូ", d: "TikTok និង Reels ជ្រើស 9:16", s: { u: "labs.google/fx/tools/flow", btn: ["*9:16", "16:9", "*1 វីដេអូ"] } },
        { t: "ចុច Generate ហើយរង់ចាំ", d: "ចេញមកហើយ ចុចមើល", s: { u: "labs.google/fx/tools/flow", file: "vid", under: ["*Generate"] } },
      ] },
      { id: "video-gemini", fix: [["រកមិនឃើញ Create video", "គណនីមិនទាន់បង់លុយ។ ប្រើ Google Flow ជំនួស។"]], icon: "play", title: "បង្កើតវីដេអូក្នុង Gemini", note: "ត្រូវបង់លុយ Google AI · 18 ឆ្នាំឡើង", lessons: [7], url: "https://gemini.google.com", help: "prompt-video", steps: [
        { t: "បើករបារខាងឆ្វេង ចុច Create video", d: "លើទូរសព្ទ៖ Menu រួច Videos", s: { u: "gemini.google.com", side: ["+ New chat", "Images", "*Create video"], box: "" } },
        { t: "ចុច Add image បើមានរូប", d: "គ្មានរូប រំលងបាន", s: { u: "gemini.google.com", btn: ["*Add image", "Add video"], box: "" } },
        { t: "ដាក់ Prompt ហើយចុច Submit", copy: "A jasmine soap bar on a light wooden table, small bubbles slowly float up, soft morning light, camera moves in slowly, calm sound.", s: { u: "gemini.google.com", box: "A jasmine soap bar on...", send: 1 } },
        { t: "រង់ចាំប៉ុន្មាននាទី", s: { u: "gemini.google.com", file: "vid" } },
        { t: "ចុច Share រួច Download video", s: { u: "gemini.google.com", file: "vid", under: ["*Share", "*Download video"] } },
      ] },
    ] },
    { group: "សំឡេងខ្មែរ", items: [
      { id: "voice", fix: [["វាអានមិនរលូន", "កាត់ប្រយោគឲ្យខ្លី ហើយដាក់ខណ្ឌ។"]], icon: "call", title: "ធ្វើសំឡេងខ្មែរក្នុង KiriTTS", note: "សាកមិនអស់លុយ ប្រហែល 6 នាទីក្នុង 1 ខែ · ប្រើលក់ដូរ ត្រូវបង់លុយ", lessons: [11], url: "https://kiritts.com", steps: [
        { t: "បើក kiritts.com", d: "ចុច Get started free ហើយបើកគណនី", s: { u: "kiritts.com", h: "KiriTTS", btn: ["*Get started free"] } },
        { t: "ដាក់អក្សរខ្មែរ", d: "ប្រយោគខ្លីៗ មានខណ្ឌ វាអានរលូនជាង", copy: "ហេតុអ្វីសាប៊ូបងរលាយអស់ក្នុង 1 សប្ដាហ៍? ព្រោះវាត្រាំក្នុងទឹក។ ដាក់វាលើប្រអប់មានរន្ធ។ សាប៊ូនឹងប្រើបានយូរ។", s: { u: "kiritts.com", form: [["អក្សរ", "ហេតុអ្វីសាប៊ូបងរលាយអស់..."]] } },
        { t: "ជ្រើសសំឡេង", d: "Maly សំឡេងស្រី · Bora សំឡេងប្រុស", s: { u: "kiritts.com", btn: ["*Maly", "Bora"] } },
        { t: "ចុច Generate Speech", s: { u: "kiritts.com", talk: 1, under: ["*Generate Speech"] } },
        { t: "ស្ដាប់ ហើយទាញយក MP3", s: { u: "kiritts.com", talk: 1, under: ["*MP3"] } },
      ] },
      { id: "voice-own", icon: "mic", title: "ឲ្យ AI និយាយដូចសំឡេងអ្នក", note: "ប្រើតែសំឡេងខ្លួនឯង ឬសុំម្ចាស់សំឡេងសិន", lessons: [11], url: "https://kiritts.com", steps: [
        { t: "ថតសំឡេង 10 វិនាទី", d: "កន្លែងស្ងាត់ និយាយធម្មតា", s: { talk: 1, under: ["*ថត"] } },
        { t: "បើក Voice Cloning", d: "ក្នុង kiritts.com", s: { u: "kiritts.com", btn: ["*Voice Cloning"] } },
        { t: "ដាក់ File សំឡេងនោះ", s: { u: "kiritts.com", frame: "File សំឡេងរបស់អ្នក" } },
        { t: "ដាក់អក្សរ ហើយស្ដាប់", d: "ដូចសំឡេងអ្នកទេ? មិនដូច ថតម្ដងទៀត", s: { u: "kiritts.com", form: [["អក្សរ", "សួស្ដីបង! ថ្ងៃនេះ..."]], talk: 1 } },
      ] },
      { id: "capcut", icon: "play", title: "ដាក់សំឡេងក្នុងវីដេអូ ដោយ CapCut", lessons: [11], steps: [
        { t: "បើក CapCut ហើយដាក់វីដេអូ", s: { h: "CapCut", file: "vid" } },
        { t: "ដាក់ File សំឡេង MP3", s: { h: "CapCut", talk: 1, under: ["*MP3"] } },
        { t: "តម្រឹមរូប និងសំឡេង", d: "និយាយអំពីអ្វី បង្ហាញអានោះ", s: { h: "CapCut", file: "vid", talk: 0 } },
        { t: "បន្ថយភ្លេង", d: "ឲ្យឮសំឡេងច្បាស់", s: { h: "ភ្លេង", btn: ["*បន្ថយសំឡេង"] } },
      ] },
    ] },
    { group: "ឯកសារ", fix: ["លេខ ឬព័ត៌មានខុស", "ប្រាប់វាថាខុសត្រង់ណា ហើយឲ្យកែ។ ឆែកលេខដោយខ្លួនឯងម្ដងទៀត។"], items: [
      { id: "read", icon: "book", title: "ឲ្យ Claude អានឯកសារ ហើយសង្ខេប", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ចុច New chat", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ចុច + ហើយជ្រើសឯកសារ", d: "PDF, Word ឬរូបថតក្រដាស", s: { u: "claude.ai", add: 1, box: "សរសេរនៅទីនេះ" } },
        { t: "សុំឲ្យសង្ខេប", copy: "សូមអានឯកសារនេះ ហើយសង្ខេបជា 5 ចំណុច ជាភាសាខ្មែរងាយៗ។ ដាក់លេខទំព័រក្រោយចំណុចនីមួយៗ។ អ្វីដែលមិនមានក្នុងឯកសារ កុំបន្ថែម។", s: { u: "claude.ai", file: "doc", box: "សូមសង្ខេបជា 5 ចំណុច...", send: 1 } },
        { t: "អាន ហើយសួរបន្ត", s: { u: "claude.ai", ai: "1. ... (ទំព័រ 2)" } },
      ] },
      { id: "excel", fix: [["វាមិនធ្វើ File ឲ្យ", "បើក Settings រួច Capabilities ហើយបើក Code execution and file creation។"]], icon: "chart", title: "ឲ្យ Claude ធ្វើ File Excel", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ចុច New chat", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ប្រាប់ថាចង់បានតារាងអ្វី", copy: "សូមធ្វើ File Excel កត់ចំណូលចំណាយ សម្រាប់ហាងសាប៊ូ។ មាន ថ្ងៃខែ មុខទំនិញ ចំណូល ចំណាយ និងលុយនៅសល់ ដែលគិតដោយខ្លួនឯង។ បូកសរុបប្រចាំខែ។", s: { u: "claude.ai", box: "សូមធ្វើ File Excel...", send: 1 } },
        { t: "រង់ចាំ ហើយបើកមើល", s: { u: "claude.ai", file: "xls" } },
        { t: "ចុច Download", d: "បើកក្នុង Excel ឬ Google Sheets", s: { u: "claude.ai", file: "xls", under: ["*Download"] } },
      ] },
      { id: "slides", icon: "play", title: "ឲ្យ Gemini ធ្វើស្លាយ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [6], url: "https://gemini.google.com", steps: [
        { t: "ចុច Add files ហើយជ្រើស Canvas", s: { u: "gemini.google.com", menu: ["Upload files", "*Canvas"], box: "" } },
        { t: "ប្រាប់ថាចង់បានស្លាយអ្វី", copy: "សូមធ្វើស្លាយ 5 ទំព័រ ណែនាំសាប៊ូធ្វើដោយដៃរបស់ខ្ញុំ៖ ហាងយើង ផលិតផល ហេតុអ្វីគេចូលចិត្ត តម្លៃ និងរបៀបទិញ។ 1 ទំព័រ មិនលើស 3 ចំណុច។", s: { u: "gemini.google.com", box: "សូមធ្វើស្លាយ 5 ទំព័រ...", send: 1 } },
        { t: "មើល ហើយប្រាប់ឲ្យកែ", s: { u: "gemini.google.com", file: "deck" } },
        { t: "ចុច Share & export", d: "ជ្រើស Export to Slides ឬ PDF", s: { u: "gemini.google.com", file: "deck", under: ["*Share & export"] } },
      ] },
    ] },
    { group: "ការងារ និងអាជីវកម្ម", fix: ["ចម្លើយមិនត្រូវនឹងហាងយើង", "ប្រាប់វាបន្ថែម៖ លក់អ្វី តម្លៃប៉ុន្មាន ដឹកទៅណា។"], items: [
      { id: "project", icon: "users", title: "បង្កើតអ្នកជួយការងារក្នុង Claude", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [8], url: "https://claude.ai", steps: [
        { t: "ចុច Projects", s: { u: "claude.ai", side: ["+ New chat", "*Projects"], box: "" } },
        { t: "ចុច + New Project ហើយដាក់ឈ្មោះ", s: { u: "claude.ai", h: "Projects", btn: ["*+ New Project"] } },
        { t: "ចុច Set project instructions", d: "បិទភ្ជាប់ព័ត៌មានហាង រួចចុច Save instructions", copy: "អ្នកជួយឆ្លើយអតិថិជនហាងសាប៊ូ។ សាប៊ូម្លិះ 3 ដុល្លារ។ ដឹកក្នុងភ្នំពេញ 1 ដុល្លារ ខេត្ត 2 ដុល្លារ។ ហៅអតិថិជនថា «បង»។ ឆ្លើយខ្លី 2 ប្រយោគ។ បើមិនដឹង សរសេរថា «សុំសួរម្ចាស់ហាងសិន»។", s: { u: "claude.ai", form: [["Set project instructions", "អ្នកជួយឆ្លើយអតិថិជន..."]], btn: ["*Save instructions"] } },
        { t: "ចុច + ដាក់ឯកសារ", d: "ឧ. បញ្ជីតម្លៃ", s: { u: "claude.ai", file: "doc", under: ["*+ ដាក់ឯកសារ"] } },
        { t: "សាកសួរដូចអតិថិជន", copy: "សាប៊ូម្លិះថ្លៃប៉ុន្មាន? ដឹកទៅសៀមរាបបានទេ?", s: { u: "claude.ai", me: "សាប៊ូម្លិះថ្លៃប៉ុន្មាន?", ai: "បង! 1 ដុំ 3 ដុល្លារ..." } },
      ] },
      { id: "app", icon: "tool", title: "បង្កើត App តូច មិនបាច់សរសេរកូដ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [8], url: "https://claude.ai", steps: [
        { t: "បើក claude.ai ចុច New chat", s: { u: "claude.ai", side: ["*+ New chat", "Projects"], box: "" } },
        { t: "ប្រាប់ថាចង់បាន App អ្វី", copy: "សូមបង្កើត App តូច 1 សម្រាប់គិតចំណេញ។ ខ្ញុំវាយ ថ្លៃដើម តម្លៃលក់ និងចំនួន។ បង្ហាញចំណេញក្នុង 1 ចំណេញសរុប និងភាគរយ។ ភាសាខ្មែរ អក្សរធំ ប្រើលើទូរសព្ទស្រួល។", s: { u: "claude.ai", box: "សូមបង្កើត App តូច 1...", send: 1 } },
        { t: "សាកចុចប្រើភ្លាម", s: { u: "claude.ai", file: "app" } },
        { t: "ចង់កែ? និយាយប្រាប់វា", copy: "ធ្វើអក្សរធំជាងនេះ", s: { u: "claude.ai", file: "app", box: "ធ្វើអក្សរធំជាងនេះ", send: 1 } },
      ] },
      { id: "gmail", icon: "link", title: "ភ្ជាប់ Gmail ជាមួយ Claude", note: "មិនអស់លុយ មានចំនួនកំណត់ · លើកុំព្យូទ័រ", lessons: [8], url: "https://claude.ai", steps: [
        { t: "ក្នុងឆាត ចុច + រួច Connectors", s: { u: "claude.ai", menu: ["Add files", "*Connectors"], box: "", add: 1 } },
        { t: "ចុច Manage connectors រក Gmail", d: "ចុច + រួច Connect", s: { u: "claude.ai", h: "Gmail", btn: ["*Connect"] } },
        { t: "ចូលគណនី Google ហើយអនុញ្ញាត", s: { u: "accounts.google.com", h: "សុខា · Gmail", btn: ["*Continue", "Cancel"] } },
        { t: "សួរវាអំពីអ៊ីមែល", copy: "សូមមើលអ៊ីមែល 3 ថ្ងៃចុងក្រោយ។ ប្រាប់ខ្ញុំជាភាសាខ្មែរ៖ អ៊ីមែលណាត្រូវឆ្លើយ ហើយគេចង់បានអ្វី។ សរសេរចម្លើយទុកឲ្យខ្ញុំមើលសិន កុំទាន់ផ្ញើ។", s: { u: "claude.ai", me: "អ៊ីមែលណាត្រូវឆ្លើយមុន?", ai: "មាន 2 ត្រូវឆ្លើយថ្ងៃនេះ..." } },
      ] },
      { id: "calendar", icon: "clock", title: "ឲ្យ Claude ដាក់ការណាត់ក្នុងប្រតិទិន", note: "មិនអស់លុយ មានចំនួនកំណត់ · លើកុំព្យូទ័រ", lessons: [8], url: "https://claude.ai", steps: [
        { t: "ភ្ជាប់ Google Calendar", d: "ធ្វើដូច Gmail តែរក Google Calendar", s: { u: "claude.ai", h: "Google Calendar", btn: ["*Connect"] } },
        { t: "ប្រាប់ការណាត់", copy: "សូមដាក់ក្នុងប្រតិទិន៖ ថ្ងៃសុក្រ ម៉ោង 2 រសៀល យកសាប៊ូ 50 ដុំ ទៅឲ្យបងសុខា។ រំលឹកខ្ញុំ 1 ម៉ោងមុន។", s: { u: "claude.ai", box: "សូមដាក់ក្នុងប្រតិទិន...", send: 1 } },
        { t: "អានមុនយល់ព្រម", d: "មើលថ្ងៃ និងម៉ោងឲ្យត្រូវ", s: { u: "claude.ai", ai: "ថ្ងៃសុក្រ ម៉ោង 2 រសៀល", under: ["*Allow"] } },
        { t: "មើលក្នុង Google Calendar", s: { u: "calendar.google.com", h: "ថ្ងៃសុក្រ", btn: ["2:00 PM · យកសាប៊ូ 50 ដុំ"] } },
      ] },
      { id: "week", icon: "chart", title: "ឲ្យ Claude គិត Post 7 ថ្ងៃ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [9], url: "https://claude.ai", steps: [
        { t: "បើក Project ហាងរបស់អ្នក", d: "មិនទាន់មាន? ចុច New chat ក៏បាន", s: { u: "claude.ai", side: ["+ New chat", "*Projects"], box: "" } },
        { t: "ដាក់ Prompt ហើយផ្ញើ", copy: "សូមធ្វើតារាង Post 7 ថ្ងៃ សម្រាប់ហាងសាប៊ូ។ មាន ថ្ងៃ ប្រធានបទ រូបឬវីដេអូ ប្រយោគដំបូង និងអ្វីដែលចង់ឲ្យគេធ្វើ។ វីដេអូខ្លី 2 លក់មិនលើស 1 ថ្ងៃ។", s: { u: "claude.ai", box: "សូមធ្វើតារាង Post 7 ថ្ងៃ...", send: 1 } },
        { t: "អានម្ដងមួយថ្ងៃ ហើយកែ", s: { u: "claude.ai", file: "xls" } },
        { t: "ចុច Copy ទុក", d: "ដាក់ក្នុង Notes ឬ Google Sheets", s: { u: "claude.ai", file: "xls", under: ["*Copy"] } },
      ] },
      { id: "script", icon: "mic", title: "ឲ្យ ChatGPT សរសេរសាច់រឿងវីដេអូ", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [9], url: "https://chatgpt.com", steps: [
        { t: "បើក ChatGPT ចុច New chat", s: { u: "chatgpt.com", side: ["*+ New chat", "Images"], box: "" } },
        { t: "ដាក់ Prompt ហើយផ្ញើ", copy: "សូមសរសេរសាច់រឿងវីដេអូ 30 វិនាទី អំពីរបៀបទុកសាប៊ូកុំឲ្យឆាប់រលាយ។ ធ្វើជាតារាង 2 ខាង៖ បង្ហាញអ្វី និយាយអ្វី។ 3 វិនាទីដំបូងជាសំណួរ។ ប្រើពាក្យខ្មែរនិយាយធម្មតា ប្រយោគខ្លីៗ។", s: { u: "chatgpt.com", box: "សូមសរសេរសាច់រឿងវីដេអូ...", send: 1 } },
        { t: "អានឮៗ ហើយកាត់ម៉ោង", d: "វែងពេក សុំឲ្យវាកាត់", s: { u: "chatgpt.com", ai: "ហេតុអ្វីសាប៊ូបងឆាប់រលាយ?" } },
        { t: "ថតដោយទូរសព្ទ", s: { file: "vid", under: ["*ថត"] } },
      ] },
      { id: "together", icon: "users", title: "ឲ្យ AI ទាំង 3 ធ្វើការជាមួយគ្នា", note: "មិនអស់លុយ មានចំនួនកំណត់", lessons: [10], steps: [
        { t: "ឲ្យ Claude សរសេរ Prompt 2", copy: "ខ្ញុំចង់លក់សាប៊ូម្លិះថ្មី ចុងសប្ដាហ៍នេះ។ អ្នកជាមេក្រុម។ សូមរៀបផែនការខ្លី រួចសរសេរ Prompt 1 ឲ្យ ChatGPT ធ្វើរូបផ្ទាំងផ្សាយ និង Prompt 1 ឲ្យ Gemini ធ្វើរូបផលិតផល។ ឲ្យរូបទាំង 2 ស្ទីលដូចគ្នា។", s: { u: "claude.ai", ai: "Prompt ទី 1... Prompt ទី 2...", under: ["*Copy"] } },
        { t: "បិទភ្ជាប់ Prompt ទី 1 ក្នុង ChatGPT", d: "រួច Download រូប", s: { u: "chatgpt.com", file: "img", under: ["*Download"] } },
        { t: "បិទភ្ជាប់ Prompt ទី 2 ក្នុង Gemini", d: "ដាក់រូបផលិតផលពិតផង រួច Download", s: { u: "gemini.google.com", file: "img", under: ["*Download full size"] } },
        { t: "ដាក់រូបទាំង 2 ចូល Claude", copy: "នេះជារូប 2 ដែល ChatGPT និង Gemini ធ្វើ។ សូមពិនិត្យថាស្ទីលត្រូវគ្នាទេ។ បន្ទាប់មក សរសេរ Post 1 និងចម្លើយខ្លី 3 សម្រាប់អតិថិជនដែលសួរតម្លៃ។", s: { u: "claude.ai", add: 1, file: "img", box: "នេះជារូប 2..." } },
        { t: "អានចុងក្រោយ ហើយបង្ហោះ", s: { u: "claude.ai", ai: "Post របស់អ្នក...", under: ["*Copy"] } },
      ] },
    ] },
  ];
}
