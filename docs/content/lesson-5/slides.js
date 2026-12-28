// ស្លាយមេរៀនទី 5 — student slides for lesson 5 (1920×1080 canvas). No teacher notes in here.
COHUB.lesson(5).slides = [
{ id: "cover", group: "ជ្រើស AI ឲ្យត្រូវ", title: "មាន AI 3 ប្រើមួយណា?", html: `
<section data-slide="cover">
<div class="art" style="position:absolute;left:1160px;top:0;width:760px;height:1080px;background:#1e7a74"><div class="ans a" style="--i:1;position:absolute;left:80px;top:210px;width:560px"><p>AI មួយណាល្អជាងគេ?</p></div><div class="ans a" style="--i:2;position:absolute;left:150px;top:430px;width:530px;background:#f0b670;border-color:#f0b670"><p>អ្នកចង់ធ្វើអ្វី?</p></div><div class="ans a" style="--i:3;position:absolute;left:80px;top:650px;width:560px"><p>ចង់សរសេរ Post និងធ្វើរូប</p></div></div>
<img src="assets/logo.png" alt="ឡូហ្គោ coHub" style="position:absolute;left:128px;top:110px;width:300px;height:66px;object-fit:contain">
<p class="eb" style="position:absolute;left:128px;top:330px;width:960px;font-size:32px">AI សម្រាប់អ្នកចាប់ផ្ដើម · មេរៀនទី 5</p>
<h1 style="position:absolute;left:128px;top:390px;width:980px;font-size:76px">មាន AI 3<br>ប្រើមួយណា?</h1>
<p class="url" style="position:absolute;left:128px;top:690px;width:960px">ជ្រើសតាមការងារ មិនមែនតាមឈ្មោះ</p>
</section>
` },
{ id: "goals", group: "ជ្រើស AI ឲ្យត្រូវ", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg><h3>ជ្រើស AI ឲ្យត្រូវការងារ</h3><p>ដឹងថាធ្វើរូប ឬអានឯកសារ គួរប្រើមួយណា</p></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-paperplane"/></svg><h3>ប្ដូរទៅ AI មួយទៀត</h3><p>ពេលអស់ចំនួន នៅតែធ្វើការងារបន្តបាន</p></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg><h3>ឲ្យ AI ធ្វើជាគ្រូ</h3><p>រៀនភាសាអង់គ្លេស សម្រាប់លក់ដូរ</p></div></div>
</div>
</section>
` },
{ id: "diff", group: "ជ្រើស AI ឲ្យត្រូវ", title: "ចង់ធ្វើការងារនេះ សាក AI មួយណាមុន?", html: `
<section data-slide="diff" class="dense tint">
<p class="eb">AI ទាំង 3 ខុសគ្នាត្រង់ណា</p>
<h2>ចង់ធ្វើការងារនេះ សាក AI មួយណាមុន?</h2>
<div class="body">
<table class="a" style="--i:1"><tr><th>ចង់ធ្វើអ្វី</th><th>សាកមុន</th><th>ព្រោះ</th></tr><tr><td><b>បង្កើតរូប</b></td><td data-l="សាកមុន">ChatGPT ឬ Gemini</td><td data-l="ព្រោះ">Claude មិនសូវប្រើធ្វើរូប</td></tr><tr><td><b>បង្កើតវីដេអូ</b></td><td data-l="សាកមុន">Gemini ឬ Google Flow</td><td data-l="ព្រោះ">មានកន្លែងធ្វើវីដេអូ</td></tr><tr><td><b>និយាយផ្ទាល់លើទូរសព្ទ</b></td><td data-l="សាកមុន">Gemini Live</td><td data-l="ព្រោះ">បើកកាមេរ៉ាបាន មិនអស់លុយ</td></tr><tr><td><b>អានឯកសារវែង</b></td><td data-l="សាកមុន">Claude ឬ Gemini</td><td data-l="ព្រោះ">អានបានវែង ក្នុងម្ដង</td></tr><tr><td><b>ធ្វើ File Excel ឬ Word</b></td><td data-l="សាកមុន">Claude</td><td data-l="ព្រោះ">ឲ្យ File ទាញយកបានភ្លាម</td></tr></table>
</div>
</section>
` },
{ id: "move", group: "ជ្រើស AI ឲ្យត្រូវ", title: "អស់ចំនួនហើយ? យកការងារទៅធ្វើបន្តក្នុង AI មួយទៀត", html: `
<section data-slide="move" class="dense">
<p class="eb">អស់ចំនួន នៅតែធ្វើបន្តបាន</p>
<h2>អស់ចំនួនហើយ? យកការងារទៅធ្វើបន្តក្នុង AI មួយទៀត</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>សុំឲ្យវាសង្ខេបការងារ</h3><p>ផ្ញើ Prompt ខាងស្ដាំ ក្នុងឆាតចាស់</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចម្លងចម្លើយនោះ</h3><p>ចុចប៊ូតុង Copy ក្រោមចម្លើយ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>បើក AI មួយទៀត</h3><p>ឧទាហរណ៍ Gemini ហើយចុច New chat</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ដាក់ចូល ហើយធ្វើបន្ត</h3><p>សរសេរថា «សូមធ្វើបន្តពីត្រង់នេះ»</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមសង្ខេបអ្វីដែលយើងបានធ្វើ៖ ខ្ញុំជាអ្នកណា ខ្ញុំចង់បានអ្វី ធ្វើដល់ណា ហើយនៅសល់អ្វី។ ខ្ញុំនឹងយកទៅប្រើក្នុងឆាតថ្មី។</p></div></div></div>
</div>
</section>
` },
{ id: "learn", group: "រៀនជាមួយ AI", title: "ឲ្យ AI ធ្វើជាគ្រូ សួរយើង ហើយកែឲ្យយើង", html: `
<section data-slide="learn" class="dense">
<p class="eb">រៀនជាមួយ AI</p>
<h2>ឲ្យ AI ធ្វើជាគ្រូ សួរយើង ហើយកែឲ្យយើង</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ប្រាប់ថាចង់រៀនអ្វី</h3><p>ឧទាហរណ៍ ភាសាអង់គ្លេសសម្រាប់លក់ដូរ</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ប្រាប់ថាយើងចេះដល់ណា</h3><p>«ខ្ញុំទើបចាប់ផ្ដើម»</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ឲ្យវាសួរម្ដង 1 សំណួរ</h3><p>យើងឆ្លើយ ហើយវាកែឲ្យ</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>មុនឈប់ សួរថាខ្សោយត្រង់ណា</h3><p>ស្អែក យើងរៀនបន្តត្រង់នោះ</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមធ្វើជាគ្រូរបស់ខ្ញុំ។ ខ្ញុំចង់រៀនភាសាអង់គ្លេស សម្រាប់លក់សាប៊ូ។ សួរខ្ញុំម្ដង 1 សំណួរ រង់ចាំខ្ញុំឆ្លើយ។ បើខុស ពន្យល់ជាភាសាខ្មែរ។ ចាប់ផ្ដើមពីងាយ។</p></div></div></div>
</div>
</section>
` },
{ id: "speak", group: "រៀនជាមួយ AI", title: "ហាត់និយាយអង់គ្លេសជាមួយ AI ដូចនិយាយជាមួយភ្ញៀវពិត", html: `
<section data-slide="speak" class="dense">
<p class="eb">ហាត់និយាយអង់គ្លេស</p>
<h2>ហាត់និយាយអង់គ្លេសជាមួយ AI ដូចនិយាយជាមួយភ្ញៀវពិត</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក App លើទូរសព្ទ</h3><p>ប្រើ ChatGPT ឬ Gemini</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុចប៊ូតុងនិយាយផ្ទាល់</h3><p>Voice ឬ Gemini Live</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ឲ្យវាធ្វើជាភ្ញៀវបរទេស</h3><p>យើងធ្វើជាអ្នកលក់</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>និយាយ 5 នាទី ក្នុង 1 ថ្ងៃ</h3><p>និយាយខុស វាកែឲ្យយើង</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>You are a tourist in my soap shop. Speak slowly. Ask me one question at a time. Correct my English after each answer.</p></div></div></div>
</div>
</section>
` },
{ id: "real", group: "ធ្វើពិត តាមជំហាន", title: "រៀនអង់គ្លេស 4 ប្រយោគ ដើម្បីលក់អាវឲ្យភ្ញៀវបរទេស", html: `
<section data-slide="real" class="dense">
<p class="eb">ឧទាហរណ៍ពិត</p>
<h2>រៀនអង់គ្លេស 4 ប្រយោគ ដើម្បីលក់អាវឲ្យភ្ញៀវបរទេស</h2>
<div class="body">
<div class="row"><div class="a" style="--i:1;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">1</p><p style="font-size:30px;font-weight:600;line-height:1.45">ប្រាប់ AI ថាយើងលក់អ្វី នៅទីណា</p></div><div class="a" style="--i:2;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">2</p><p style="font-size:30px;font-weight:600;line-height:1.45">ទុកតារាងក្នុងទូរសព្ទ</p></div><div class="a" style="--i:3;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">3</p><p style="font-size:30px;font-weight:600;line-height:1.45">ចុចស្ដាប់ រួចនិយាយតាម</p></div></div><div class="row" style="gap:40px;margin-top:12px"><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k">Prompt ដែលចម្លងទៅប្រើបាន</p><div class="say a" style="--i:4;padding:28px 36px"><p style="font-size:33px;line-height:1.65">ខ្ញុំលក់អាវយឺតនៅផ្សាររាត្រី។ សូមឲ្យប្រយោគអង់គ្លេសងាយៗ 4 ដែលខ្ញុំត្រូវនិយាយជាមួយភ្ញៀវបរទេស។ អាវ 1 តម្លៃ 5 ដុល្លារ យក 2 តម្លៃ 9 ដុល្លារ។ ធ្វើជាតារាង៖ អង់គ្លេស របៀបអានជាអក្សរខ្មែរ និងន័យ។</p></div><div class="ans a" style="--i:6;padding:20px 32px"><p style="font-size:30px;line-height:1.55"><b>មិនទាន់ពេញចិត្ត? សរសេរបន្តថា៖</b> «ឲ្យខ្ញុំ 3 ប្រយោគទៀត ពេលភ្ញៀវតថ្លៃ»</p></div></div><div style="flex:6;display:flex;flex-direction:column;gap:14px"><p class="k" style="color:#1f6d39">គំរូលទ្ធផលដែលចេញមក</p><div class="card a good" style="--i:5;padding:20px 28px;flex:none"><table style="width:100%;font-size:28px;line-height:1.5"><tr><th style="padding:12px 10px">អង់គ្លេស</th><th style="padding:12px 10px">អានថា</th><th style="padding:12px 10px">ន័យ</th></tr><tr><td style="padding:12px 10px">Can I help you?</td><td style="padding:12px 10px">ខេន អាយ ហេល យូ</td><td style="padding:12px 10px">ឲ្យខ្ញុំជួយទេ?</td></tr><tr><td style="padding:12px 10px">It is five dollars.</td><td style="padding:12px 10px">អ៊ីត អ៊ីស ហ្វាយ ដលឡា</td><td style="padding:12px 10px">ថ្លៃ 5 ដុល្លារ</td></tr><tr><td style="padding:12px 10px">You can try it on.</td><td style="padding:12px 10px">យូ ខេន ត្រាយ អ៊ីត អន</td><td style="padding:12px 10px">សាកពាក់បាន</td></tr><tr><td style="padding:12px 10px">Two for nine dollars.</td><td style="padding:12px 10px">ធូ ហ្វរ ណាញ ដលឡា</td><td style="padding:12px 10px">យក 2 តែ 9 ដុល្លារ</td></tr></table></div></div></div>
</div>
</section>
` },
{ id: "fileone", group: "ធ្វើពិត តាមជំហាន", title: "ក្រដាសអង់គ្លេសសម្រាប់លក់អាវ ព្រីនយកទៅហាងបាន", html: `
<section data-slide="fileone" class="dense">
<p class="eb">ឯកសារពិត</p>
<h2>ក្រដាសអង់គ្លេសសម្រាប់លក់អាវ ព្រីនយកទៅហាងបាន</h2>
<div class="body">
<div class="row" style="gap:44px;align-items:flex-start"><div class="a" style="--i:1;flex:1;min-width:0;display:flex;flex-direction:column;gap:14px"><p style="font-size:32px;font-weight:700;line-height:1.5;color:#1f6d39">File Word ដែលវាធ្វើឲ្យ មាន 7 ប្រយោគ</p><a class="pic" href="assets/pics/english-for-selling.webp" target="_blank"><img src="assets/pics/english-for-selling.webp" width="1800" height="1130" alt="File Word ដែលវាធ្វើឲ្យ មាន 7 ប្រយោគ" style="max-width:100%;max-height:665px;width:auto;height:auto;align-self:flex-start;border:2px solid #2f8a4c"></a></div></div>
</div>
</section>
` },
{ id: "who", group: "ធ្វើពិត តាមជំហាន", title: "ការងារនេះ ប្រើ AI មួយណា ហើយសរសេរអ្វី", html: `
<section data-slide="who" class="dense">
<p class="eb">យកទៅប្រើពិត</p>
<h2>ការងារនេះ ប្រើ AI មួយណា ហើយសរសេរអ្វី</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg><h3>សិស្ស និស្សិត</h3></div><p style="font-size:30px;line-height:1.6">ត្រៀមប្រឡង។ ប្រើ ChatGPT ឬ Gemini</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">នេះជារូបមេរៀនរបស់ខ្ញុំ។ សូមសួរខ្ញុំ 10 សំណួរ ម្ដងមួយ។ បើខ្ញុំខុស ពន្យល់ឲ្យងាយ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> ដឹងថាខ្សោយត្រង់ណា មុនចូលប្រឡង</p></div><div class="card a" style="--i:2;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>បុគ្គលិកការិយាល័យ</h3></div><p style="font-size:30px;line-height:1.6">ឯកសារវែង 20 ទំព័រ។ ប្រើ Claude</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">សូមសង្ខេបឯកសារនេះជា 5 ចំណុច។ ប្រាប់លេខទំព័រ និងអ្វីដែលខ្ញុំត្រូវធ្វើ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> យល់ឯកសារ ក្នុងរយៈពេលប៉ុន្មាននាទី</p></div><div class="card a" style="--i:3;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>អ្នកលក់</h3></div><p style="font-size:30px;line-height:1.6">ត្រូវការរូបផ្សាយ។ ប្រើ ChatGPT ឬ Gemini</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">បង្កើតរូបសាប៊ូលើតុឈើ ពន្លឺពេលព្រឹក ទំហំការ៉េ 1:1។ កុំដាក់អក្សរក្នុងរូប។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> រូបស្អាត សម្រាប់ដាក់ក្នុង Post</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "ធ្វើពិត តាមជំហាន", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>ជ្រើស AI តាមការងារ</h3><p>ធ្វើរូប អានឯកសារ ឬនិយាយ ប្រើខុសគ្នា</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>អស់ចំនួន ប្ដូរទៅមួយទៀត</h3><p>សុំឲ្យវាសង្ខេប រួចយកទៅធ្វើបន្ត</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>ចង់ចេះអ្វី ឲ្យ AI បង្រៀន</h3><p>ប្រាប់វាថា យើងត្រូវប្រើនៅពេលណា</p></div></div>
</div>
</section>
` },
];
