// ស្លាយមេរៀនទី 11 — student slides for lesson 11 (1920×1080 canvas). No teacher notes in here.
COHUB.lesson(11).slides = [
{ id: "cover", group: "ធ្វើសំឡេងខ្មែរ", title: "ធ្វើសំឡេងខ្មែរ ដោយ AI", html: `
<section data-slide="cover">
<div class="art" style="position:absolute;left:1160px;top:0;width:760px;height:1080px;background:#1e7a74"><div class="ans a" style="--i:1;position:absolute;left:80px;top:210px;width:560px"><p>ខ្ញុំខ្មាស មិនហ៊ាននិយាយក្នុងវីដេអូទេ</p></div><div class="ans a" style="--i:2;position:absolute;left:150px;top:430px;width:530px;background:#f0b670;border-color:#f0b670"><p>មិនអីទេ! ឲ្យ AI អានជំនួស</p></div><div class="ans a" style="--i:3;position:absolute;left:80px;top:650px;width:560px"><p>អានជាខ្មែរបានដែរ?</p></div></div>
<img src="assets/logo.png" alt="ឡូហ្គោ coHub" style="position:absolute;left:128px;top:110px;width:300px;height:66px;object-fit:contain">
<p class="eb" style="position:absolute;left:128px;top:330px;width:960px;font-size:32px">AI សម្រាប់អ្នកចាប់ផ្ដើម · មេរៀនទី 11</p>
<h1 style="position:absolute;left:128px;top:390px;width:980px;font-size:76px">ធ្វើសំឡេងខ្មែរ<br>ដោយ AI</h1>
<p class="url" style="position:absolute;left:128px;top:690px;width:960px">ដាក់អក្សរ ចេញជាសំឡេង</p>
</section>
` },
{ id: "goals", group: "ធ្វើសំឡេងខ្មែរ", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M128 24a40 40 0 0 0-40 40v64a40 40 0 0 0 80 0V64a40 40 0 0 0-40-40ZM56 128a72 72 0 0 0 144 0M128 200v36" /></svg><h3>ឲ្យ AI អានអក្សរខ្មែរ</h3><p>ដាក់អក្សរចូល វាចេញជាសំឡេងនិយាយ</p></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-users"/></svg><h3>ឲ្យ AI និយាយដូចយើង</h3><p>ថតសំឡេងខ្លួនឯង 10 វិនាទី បានហើយ</p></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M28 68h140v120H28ZM168 112l60-32v96l-60-32" /></svg><h3>ដាក់សំឡេងក្នុងវីដេអូ</h3><p>បានវីដេអូលក់ 1 ដោយមិនបាច់និយាយ</p></div></div>
</div>
</section>
` },
{ id: "tools", group: "ធ្វើសំឡេងខ្មែរ", title: "AI 2 ដែលអានខ្មែរបាន", html: `
<section data-slide="tools" class="dense tint">
<p class="eb">ស្គាល់ AI 2</p>
<h2>AI 2 ដែលអានខ្មែរបាន</h2>
<div class="body">
<table class="a" style="--i:1"><tr><th></th><th>KiriTTS</th><th>Phumi TTS</th></tr><tr><td><b>Website</b></td><td data-l="KiriTTS">kiritts.com</td><td data-l="Phumi TTS">phu-mi.com/tts</td></tr><tr><td><b>ភាសា</b></td><td data-l="KiriTTS">ខ្មែរ អង់គ្លេស និងភាសាផ្សេង</td><td data-l="Phumi TTS">ខ្មែរ ចិន អង់គ្លេស</td></tr><tr><td><b>សាកមិនអស់លុយ</b></td><td data-l="KiriTTS">ប្រហែល 6 នាទី ក្នុង 1 ខែ</td><td data-l="Phumi TTS">បាន</td></tr><tr><td><b>ប្រើសម្រាប់លក់ដូរ</b></td><td data-l="KiriTTS">ត្រូវបង់លុយ ពី $2.99 ក្នុង 1 ខែ</td><td data-l="Phumi TTS">សួរគេសិន</td></tr></table>
</div>
</section>
` },
{ id: "make", group: "ធ្វើសំឡេងខ្មែរ", title: "ដាក់អក្សរខ្មែរចូល ហើយវាអានឲ្យយើង", html: `
<section data-slide="make" class="dense">
<p class="eb">ប្រើ KiriTTS</p>
<h2>ដាក់អក្សរខ្មែរចូល ហើយវាអានឲ្យយើង</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ចូល kiritts.com</h3><p>ចុច Get started free ហើយបើកគណនី</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ដាក់អក្សរខ្មែរ</h3><p>ម្ដងមិនលើស 500 តួអក្សរ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ជ្រើសសំឡេង</h3><p>Maly ជាសំឡេងស្រី Bora ជាសំឡេងប្រុស</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Generate Speech</h3><p>ស្ដាប់សិន រួចទាញយក MP3</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>ហេតុអ្វីសាប៊ូបងរលាយអស់ក្នុង 1 សប្ដាហ៍? ព្រោះវាត្រាំក្នុងទឹក។ ដាក់វាលើប្រអប់មានរន្ធ។ សាប៊ូនឹងប្រើបានយូរ។</p></div></div></div>
</div>
</section>
` },
{ id: "fix", group: "ធ្វើសំឡេងខ្មែរ", title: "សរសេរប្រយោគខ្លីៗ AI អានរលូនជាង", html: `
<section data-slide="fix" class="big">
<p class="eb">ធ្វើឲ្យវាអានរលូន</p>
<h2>សរសេរប្រយោគខ្លីៗ AI អានរលូនជាង</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ វែងពេក គ្មានខណ្ឌ</h3><p>សាប៊ូយើងធ្វើពីដូងសុទ្ធក្រអូបយូរហើយមិនធ្វើឲ្យស្បែកស្ងួតទិញឥឡូវថែមមួយ</p><p class="small">វាអានលឿន ហើយគ្មានដកដង្ហើម</p></div><div class="card a good" style="--i:2"><h3>✓ ប្រយោគខ្លី មានខណ្ឌ</h3><p>សាប៊ូយើងធ្វើពីដូងសុទ្ធ។ ក្រអូបយូរ។ ស្បែកមិនស្ងួត។ ទិញឥឡូវ ថែមមួយ។</p><p class="small">វាឈប់តាមខណ្ឌ ដូចមនុស្សនិយាយ</p></div></div>
</div>
</section>
` },
{ id: "clone", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "ឲ្យ AI និយាយដោយសំឡេងរបស់អ្នក", html: `
<section data-slide="clone" class="dense">
<p class="eb">ប្រើសំឡេងខ្លួនឯង</p>
<h2>ឲ្យ AI និយាយដោយសំឡេងរបស់អ្នក</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>រកកន្លែងស្ងាត់</h3><p>បិទកង្ហារ និងទូរទស្សន៍សិន</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ថតសំឡេង 10 វិនាទី</h3><p>និយាយធម្មតា ឲ្យច្បាស់ៗ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>បើក Voice Cloning</h3><p>ដាក់ File សំឡេងនោះចូល</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ដាក់អក្សរថ្មី ហើយស្ដាប់</h3><p>មិនទាន់ដូច ថតម្ដងទៀតនៅកន្លែងស្ងាត់ជាង</p></div></div>
</div>
</section>
` },
{ id: "ok", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "ចង់ប្រើសំឡេងអ្នកណា ត្រូវសុំអ្នកនោះសិន", html: `
<section data-slide="ok" class="big">
<p class="eb">សុំម្ចាស់សំឡេងសិន</p>
<h2>ចង់ប្រើសំឡេងអ្នកណា ត្រូវសុំអ្នកនោះសិន</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ កុំធ្វើបែបនេះ</h3><p>យកសំឡេងតារា ឬមិត្តភក្ដិ មកធ្វើ ដោយមិនប្រាប់គេ</p><p class="small">គេអាចខឹង ហើយយើងអាចមានរឿង</p></div><div class="card a good" style="--i:2"><h3>✓ ធ្វើបែបនេះវិញ</h3><p>ប្រើសំឡេងខ្លួនឯង ឬសុំគេសិន ហើយប្រាប់ថាយកទៅធ្វើអ្វី</p><p class="small">ផ្ញើសារសុំ ហើយទុកចម្លើយគេ</p></div></div>
</div>
</section>
` },
{ id: "video", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "យកសំឡេងនោះ ទៅដាក់ក្នុង CapCut", html: `
<section data-slide="video" class="dense">
<p class="eb">ដាក់ក្នុងវីដេអូ</p>
<h2>យកសំឡេងនោះ ទៅដាក់ក្នុង CapCut</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើក CapCut</h3><p>ដាក់វីដេអូដែលធ្វើក្នុងមេរៀនទី 7</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ដាក់ File សំឡេង</h3><p>MP3 ដែលទាញយកពី KiriTTS</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ដាក់រូបឲ្យត្រូវនឹងសំឡេង</h3><p>និយាយអំពីអ្វី បង្ហាញរូបនោះ</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t wide"><h3>បន្ថយសំឡេងភ្លេង</h3><p>ឲ្យគេឮសំឡេងនិយាយច្បាស់</p></div></div>
</div>
</section>
` },
{ id: "real", group: "ធ្វើពិត តាមជំហាន", title: "វីដេអូលក់សាប៊ូ 15 វិនាទី ដែល AI និយាយឲ្យ", html: `
<section data-slide="real" class="dense">
<p class="eb">ឧទាហរណ៍ពិត</p>
<h2>វីដេអូលក់សាប៊ូ 15 វិនាទី ដែល AI និយាយឲ្យ</h2>
<div class="body">
<div class="row"><div class="a" style="--i:1;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">1</p><p style="font-size:30px;font-weight:600;line-height:1.45">ឲ្យ ChatGPT សរសេរអត្ថបទអាន</p></div><div class="a" style="--i:2;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">2</p><p style="font-size:30px;font-weight:600;line-height:1.45">ដាក់ក្នុង KiriTTS ទាញយក MP3</p></div><div class="a" style="--i:3;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">3</p><p style="font-size:30px;font-weight:600;line-height:1.45">ដាក់ជាមួយវីដេអូក្នុង CapCut</p></div></div><div class="row" style="gap:40px;margin-top:12px"><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k">Prompt ដែលចម្លងទៅប្រើបាន</p><div class="say a" style="--i:4;padding:28px 36px"><p style="font-size:36px;line-height:1.65">សូមសរសេរអត្ថបទអានសម្រាប់វីដេអូ 15 វិនាទី លក់សាប៊ូម្លិះធ្វើដោយដៃ តម្លៃ 3 ដុល្លារ។ ប្រើប្រយោគខ្លីៗ 5 ប្រយោគ ចប់ដោយខណ្ឌ។ លេខ សរសេរជាអក្សរ។</p></div><div class="ans a" style="--i:6;padding:20px 32px"><p style="font-size:30px;line-height:1.55"><b>មិនទាន់ពេញចិត្ត? សរសេរបន្តថា៖</b> «ប្រយោគទី 1 ឲ្យជាសំណួរ»</p></div></div><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k" style="color:#1f6d39">គំរូលទ្ធផលដែលចេញមក</p><div class="card a good" style="--i:5;padding:28px 36px;gap:12px;flex:none"><p style="font-size:36px;line-height:1.65"><b>អត្ថបទសម្រាប់ដាក់ក្នុង KiriTTS៖</b></p><p style="font-size:36px;line-height:1.65">ចង់បានសាប៊ូក្រអូបស្រាលៗទេ?</p><p style="font-size:36px;line-height:1.65">នេះជាសាប៊ូម្លិះ ធ្វើដោយដៃ។</p><p style="font-size:36px;line-height:1.65">ក្រអូបល្មម ប្រើបានរាល់ថ្ងៃ។</p><p style="font-size:36px;line-height:1.65">មួយដុំ តែបីដុល្លារប៉ុណ្ណោះ។</p><p style="font-size:36px;line-height:1.65">ចង់បាន សូម Inbox មកឥឡូវនេះ!</p><p style="font-size:36px;line-height:1.65"><b>ចប់ហើយបាន៖</b> វីដេអូ 1 មានរូប មានសំឡេង</p></div></div></div>
</div>
</section>
` },
{ id: "who", group: "ធ្វើពិត តាមជំហាន", title: "សិស្ស បុគ្គលិក និងអ្នកលក់ ប្រើសំឡេង AI ធ្វើអ្វី", html: `
<section data-slide="who" class="dense">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ ប្រើសំឡេង AI ធ្វើអ្វី</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg><h3>សិស្ស និស្សិត</h3></div><p style="font-size:30px;line-height:1.6">ចង់ស្ដាប់មេរៀន ពេលជិះម៉ូតូឌុប ឬធ្វើការផ្ទះ</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">សូមសង្ខេបមេរៀននេះ ជា 8 ប្រយោគខ្លីៗ សម្រាប់អានឮៗ។ ប្រើពាក្យងាយៗ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> ដាក់ក្នុង KiriTTS បាន MP3 ស្ដាប់រំលឹក</p></div><div class="card a" style="--i:2;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>បុគ្គលិកការិយាល័យ</h3></div><p style="font-size:30px;line-height:1.6">ធ្វើវីដេអូណែនាំបុគ្គលិកថ្មី</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">សូមសរសេរអត្ថបទអាន 1 នាទី ណែនាំបុគ្គលិកថ្មី៖ ម៉ោងធ្វើការ របៀបសុំច្បាប់ និងអ្នកដែលត្រូវសួរ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> សំឡេងណែនាំ ដាក់លើស្លាយ ឬវីដេអូ</p></div><div class="card a" style="--i:3;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>អ្នកលក់</h3></div><p style="font-size:30px;line-height:1.6">ផ្សាយក្នុងហាង ឬលើឡានលក់</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">សូមសរសេរអត្ថបទផ្សាយ 15 វិនាទី លក់នំប៉័ងក្ដៅៗ 1 ដើម 2000 រៀល។ និយាយសប្បាយៗ។ លេខ សរសេរជាអក្សរ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> សំឡេងផ្សាយ ចាក់តាមទូរសព្ទ ឬឧបករណ៍បំពងសំឡេង</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "ធ្វើពិត តាមជំហាន", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>សរសេរប្រយោគខ្លីៗ</h3><p>ដាក់ខណ្ឌ ឲ្យវាឈប់ដកដង្ហើម</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>ស្ដាប់ឲ្យចប់ មុនបង្ហោះ</h3><p>ពាក្យណាអានខុស សរសេរតាមសំឡេង</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>សុំម្ចាស់សំឡេងជានិច្ច</h3><p>ហើយប្រាប់អ្នកមើលថា នេះជាសំឡេង AI</p></div></div>
</div>
</section>
` },
];
