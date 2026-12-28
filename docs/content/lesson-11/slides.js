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
{ id: "goals", group: "ធ្វើសំឡេងខ្មែរ", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M128 24a40 40 0 0 0-40 40v64a40 40 0 0 0 80 0V64a40 40 0 0 0-40-40ZM56 128a72 72 0 0 0 144 0M128 200v36" /></svg><h3>ធ្វើសំឡេងខ្មែរ</h3></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-users"/></svg><h3>ប្រើសំឡេងខ្លួនឯង</h3></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M28 68h140v120H28ZM168 112l60-32v96l-60-32" /></svg><h3>ដាក់ក្នុងវីដេអូ</h3></div></div>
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
{ id: "make", group: "ធ្វើសំឡេងខ្មែរ", title: "ដាក់អក្សរ ចេញជាសំឡេង", html: `
<section data-slide="make" class="dense">
<p class="eb">KiriTTS</p>
<h2>ដាក់អក្សរ ចេញជាសំឡេង</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ចូល kiritts.com</h3><p>ចុច Get started free</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ដាក់អក្សរខ្មែរ</h3></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ជ្រើសសំឡេង</h3><p>Maly ស្រី ឬ Bora ប្រុស</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Generate Speech</h3><p>ស្ដាប់ ហើយទាញយក MP3</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>ហេតុអ្វីសាប៊ូបងរលាយអស់ក្នុង 1 សប្ដាហ៍? ព្រោះវាត្រាំក្នុងទឹក។ ដាក់វាលើប្រអប់មានរន្ធ។ សាប៊ូនឹងប្រើបានយូរ។</p></div></div></div>
</div>
</section>
` },
{ id: "fix", group: "ធ្វើសំឡេងខ្មែរ", title: "សរសេរខ្លី AI អានរលូន", html: `
<section data-slide="fix" class="big">
<p class="eb">អានមិនរលូន?</p>
<h2>សរសេរខ្លី AI អានរលូន</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ វែងពេក</h3><p>សាប៊ូយើងធ្វើពីដូងសុទ្ធក្រអូបយូរហើយមិនធ្វើឲ្យស្បែកស្ងួតទិញឥឡូវថែមមួយ</p></div><div class="card a good" style="--i:2"><h3>✓ ខ្លី មានខណ្ឌ</h3><p>សាប៊ូយើងធ្វើពីដូងសុទ្ធ។ ក្រអូបយូរ។ ស្បែកមិនស្ងួត។ ទិញឥឡូវ ថែមមួយ។</p></div></div>
</div>
</section>
` },
{ id: "clone", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "ឲ្យ AI និយាយដូចអ្នក", html: `
<section data-slide="clone" class="dense">
<p class="eb">សំឡេងខ្លួនឯង</p>
<h2>ឲ្យ AI និយាយដូចអ្នក</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>រកកន្លែងស្ងាត់</h3><p>បិទកង្ហារ និងទូរទស្សន៍</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ថត 10 វិនាទី</h3><p>និយាយធម្មតា ឲ្យច្បាស់</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>បើក Voice Cloning</h3><p>ដាក់ File សំឡេងនោះ</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ដាក់អក្សរ ហើយស្ដាប់</h3><p>ដូចសំឡេងអ្នកទេ?</p></div></div>
</div>
</section>
` },
{ id: "ok", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "សំឡេងអ្នកណា ត្រូវសុំអ្នកនោះ", html: `
<section data-slide="ok" class="big">
<p class="eb">សុំគេសិន</p>
<h2>សំឡេងអ្នកណា ត្រូវសុំអ្នកនោះ</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ កុំធ្វើ</h3><p>យកសំឡេងតារា ឬមិត្តភក្ដិ មកធ្វើ ដោយមិនប្រាប់គេ</p></div><div class="card a good" style="--i:2"><h3>✓ ធ្វើបាន</h3><p>ប្រើសំឡេងខ្លួនឯង ឬសុំគេសិន ហើយប្រាប់ថាយកទៅធ្វើអ្វី</p></div></div>
</div>
</section>
` },
{ id: "video", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "យកសំឡេងដាក់ក្នុង CapCut", html: `
<section data-slide="video" class="dense">
<p class="eb">ដាក់ក្នុងវីដេអូ</p>
<h2>យកសំឡេងដាក់ក្នុង CapCut</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើក CapCut</h3><p>ដាក់វីដេអូពីមេរៀនទី 7</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ដាក់ File សំឡេង</h3><p>MP3 ពី KiriTTS</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>តម្រឹមរូប និងសំឡេង</h3><p>និយាយអំពីអ្វី បង្ហាញអានោះ</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t wide"><h3>បន្ថយភ្លេង</h3><p>ឲ្យឮសំឡេងច្បាស់</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "សំឡេងខ្លួនឯង និងវីដេអូ", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>សរសេរខ្លី</h3></div><div class="card a" style="--i:2"><p class="n">2</p><h3>ស្ដាប់មុនបង្ហោះ</h3></div><div class="card a" style="--i:3"><p class="n">3</p><h3>សុំម្ចាស់សំឡេង</h3></div></div>
</div>
</section>
` },
];
