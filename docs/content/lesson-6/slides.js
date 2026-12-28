// ស្លាយមេរៀនទី 6 — student slides for lesson 6 (1920×1080 canvas). No teacher notes in here.
COHUB.lesson(6).slides = [
{ id: "cover", group: "ឲ្យ AI អានឯកសារ", title: "ឲ្យ AI ធ្វើឯកសារ តារាង និងស្លាយ", html: `
<section data-slide="cover">
<div class="art" style="position:absolute;left:1160px;top:0;width:760px;height:1080px;background:#1e7a74"><div class="ans a" style="--i:1;position:absolute;left:80px;top:210px;width:560px"><p>ឯកសារនេះ 30 ទំព័រ វែងណាស់!</p></div><div class="ans a" style="--i:2;position:absolute;left:150px;top:430px;width:530px;background:#f0b670;border-color:#f0b670"><p>សង្ខេបជា 5 ចំណុច ជូនហើយ</p></div><div class="ans a" style="--i:3;position:absolute;left:80px;top:650px;width:560px"><p>ល្អ! ឥឡូវ ធ្វើតារាងឲ្យខ្ញុំ</p></div></div>
<img src="assets/logo.png" alt="ឡូហ្គោ coHub" style="position:absolute;left:128px;top:110px;width:300px;height:66px;object-fit:contain">
<p class="eb" style="position:absolute;left:128px;top:330px;width:960px;font-size:32px">AI សម្រាប់អ្នកចាប់ផ្ដើម · មេរៀនទី 6</p>
<h1 style="position:absolute;left:128px;top:390px;width:980px;font-size:76px">ឲ្យ AI ធ្វើឯកសារ<br>តារាង និងស្លាយ</h1>
<p class="url" style="position:absolute;left:128px;top:690px;width:960px">ប្រើ Claude និង Gemini</p>
</section>
` },
{ id: "goals", group: "ឲ្យ AI អានឯកសារ", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>អានឯកសារវែង</h3></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-chart"/></svg><h3>ធ្វើតារាង</h3></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true"><use href="#i-play"/></svg><h3>ធ្វើស្លាយ</h3></div></div>
</div>
</section>
` },
{ id: "read", group: "ឲ្យ AI អានឯកសារ", title: "ដាក់ឯកសារចូល ហើយសួរវា", html: `
<section data-slide="read" class="dense">
<p class="eb">អានឯកសារ</p>
<h2>ដាក់ឯកសារចូល ហើយសួរវា</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក claude.ai</h3><p>ចុច New chat</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច + ហើយជ្រើសឯកសារ</h3><p>PDF Word ឬរូបថតក្រដាស</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>សុំឲ្យសង្ខេប</h3></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>សួរបន្ត</h3><p>«ចំណុចទី 2 នៅទំព័រណា?»</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមអានឯកសារនេះ ហើយសង្ខេបជា 5 ចំណុច ជាភាសាខ្មែរងាយៗ។ ដាក់លេខទំព័រក្រោយចំណុចនីមួយៗ។ អ្វីដែលមិនមានក្នុងឯកសារ កុំបន្ថែម។</p></div></div></div>
</div>
</section>
` },
{ id: "sheet", group: "ធ្វើតារាង និងស្លាយ", title: "ឲ្យ Claude ធ្វើ File Excel", html: `
<section data-slide="sheet" class="dense">
<p class="eb">ធ្វើតារាង</p>
<h2>ឲ្យ Claude ធ្វើ File Excel</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក New chat</h3><p>ក្នុង Claude</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>សរសេរ Prompt</h3></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>រង់ចាំ ហើយបើកមើល</h3><p>វាធ្វើ File ក្នុងឆាត</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Download</h3><p>បើកក្នុង Excel ឬ Google Sheets</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a long" style="--i:1"><p>សូមធ្វើ File Excel កត់ចំណូលចំណាយ សម្រាប់ហាងសាប៊ូ។ មាន ថ្ងៃខែ មុខទំនិញ ចំណូល ចំណាយ និងលុយនៅសល់ ដែលគិតដោយខ្លួនឯង។ បូកសរុបប្រចាំខែ។ ដាក់ឧទាហរណ៍ 3 ជួរ ហើយពន្យល់រូបមន្តឲ្យងាយ។</p></div></div></div>
</div>
</section>
` },
{ id: "num", group: "ធ្វើតារាង និងស្លាយ", title: "កុំជឿលេខភ្លាម សាក 3 យ៉ាងនេះ", html: `
<section data-slide="num" class="dense">
<p class="eb">ឆែកលេខ</p>
<h2>កុំជឿលេខភ្លាម សាក 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>វាយលេខងាយៗ</h3><p>ចំណូល 100 ចំណាយ 30 ត្រូវនៅសល់ 70</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>បូកដោយដៃ 3 ជួរ</h3><p>ប្រើម៉ាស៊ីនគិតលេខក្នុងទូរសព្ទ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>បន្ថែម 1 ជួរថ្មី</h3><p>សរុបប្ដូរតាមទេ?</p></div></div>
</div>
</section>
` },
{ id: "slides", group: "ធ្វើតារាង និងស្លាយ", title: "ឲ្យ Gemini ធ្វើស្លាយ 5 ទំព័រ", html: `
<section data-slide="slides" class="dense">
<p class="eb">ធ្វើស្លាយ</p>
<h2>ឲ្យ Gemini ធ្វើស្លាយ 5 ទំព័រ</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>សុំគម្រោងសិន</h3></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច Add files ហើយជ្រើស Canvas</h3><p>ក្នុង gemini.google.com</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>«សូមធ្វើជាស្លាយ»</h3><p>រួចចុច Submit</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Share & export</h3><p>ជ្រើស Export to Slides ឬ PDF</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមធ្វើស្លាយ 5 ទំព័រ ណែនាំសាប៊ូធ្វើដោយដៃរបស់ខ្ញុំ៖ ហាងយើង ផលិតផល ហេតុអ្វីគេចូលចិត្ត តម្លៃ និងរបៀបទិញ។ 1 ទំព័រ មិនលើស 3 ចំណុច។</p></div></div></div>
</div>
</section>
` },
{ id: "ex2", group: "សាកធ្វើ និងកិច្ចការផ្ទះ", title: "ធ្វើសម្រង់តម្លៃ 1", html: `
<section data-slide="ex2" class="dense">
<p class="eb">លំហាត់ · ប្រហែល 15 នាទី</p>
<h2>ធ្វើសម្រង់តម្លៃ 1</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ចម្លង Prompt នេះ</h3><p>ចូល Claude</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច Download</h3><p>បើក File</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ឆែកលេខ</h3><p>«100 បញ្ចុះ 10% ត្រូវបង់ 90»</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមធ្វើ File Excel សម្រង់តម្លៃ។ ទំនិញ 3 មុខ មានចំនួន តម្លៃ 1 និងសរុប។ បញ្ចុះតម្លៃ 10% រួចគិតលុយត្រូវបង់។ ដាក់ឈ្មោះហាងខាងលើ។</p></div></div></div>
</div>
</section>
` },
{ id: "home", group: "សាកធ្វើ និងកិច្ចការផ្ទះ", title: "ធ្វើតារាងលុយ សម្រាប់ហាងអ្នក", html: `
<section data-slide="home">
<p class="eb">កិច្ចការផ្ទះ</p>
<h2>ធ្វើតារាងលុយ សម្រាប់ហាងអ្នក</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>ឲ្យ AI ធ្វើតារាង</h3><p>ចំណូល និងចំណាយ</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>កត់ 3 ថ្ងៃ</h3><p>លុយពិត</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>ឆែកលេខ</h3><p>មុនប្រើ</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "សាកធ្វើ និងកិច្ចការផ្ទះ", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>សុំលេខទំព័រ</h3></div><div class="card a" style="--i:2"><p class="n">2</p><h3>សាកលេខងាយៗ</h3></div><div class="card a" style="--i:3"><p class="n">3</p><h3>គម្រោងសិន ស្លាយក្រោយ</h3></div></div>
</div>
</section>
` },
];
