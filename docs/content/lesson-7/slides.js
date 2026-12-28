// ស្លាយមេរៀនទី 7 — student slides for lesson 7 (1920×1080 canvas). No teacher notes in here.
COHUB.lesson(7).slides = [
{ id: "cover", group: "បង្កើតរូប", title: "បង្កើតរូបភាព និងវីដេអូជាមួយ AI", html: `
<section data-slide="cover">
<div class="art" style="position:absolute;left:1160px;top:0;width:760px;height:1080px;background:#1e7a74"><div class="ans a" style="--i:1;position:absolute;left:80px;top:210px;width:560px"><p>ដាក់សាប៊ូនេះលើតុឈើ ពន្លឺពេលព្រឹក</p></div><div class="ans a" style="--i:2;position:absolute;left:150px;top:430px;width:530px;background:#f0b670;border-color:#f0b670"><p>បានហើយ! ចង់ឲ្យវាមានចលនាទេ?</p></div><div class="ans a" style="--i:3;position:absolute;left:80px;top:650px;width:560px"><p>ចង់! ធ្វើវីដេអូ 8 វិនាទី</p></div></div>
<img src="assets/logo.png" alt="ឡូហ្គោ coHub" style="position:absolute;left:128px;top:110px;width:300px;height:66px;object-fit:contain">
<p class="eb" style="position:absolute;left:128px;top:330px;width:960px;font-size:32px">AI សម្រាប់អ្នកចាប់ផ្ដើម · មេរៀនទី 7</p>
<h1 style="position:absolute;left:128px;top:390px;width:980px;font-size:76px">បង្កើតរូបភាព<br>និងវីដេអូជាមួយ AI</h1>
<p class="url" style="position:absolute;left:128px;top:690px;width:960px">ប្រើ ChatGPT, Gemini និង Google Flow</p>
</section>
` },
{ id: "goals", group: "បង្កើតរូប", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M36 52h184v152H36ZM36 176l52-52 44 44 24-24 64 60M160 104h.1" /></svg><h3>បង្កើតរូប</h3></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-tool"/></svg><h3>កែរូបរបស់អ្នក</h3></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M28 68h140v120H28ZM168 112l60-32v96l-60-32" /></svg><h3>បង្កើតវីដេអូ</h3></div></div>
</div>
</section>
` },
{ id: "five", group: "បង្កើតរូប", title: "រូបល្អ ត្រូវប្រាប់ 5 យ៉ាង", html: `
<section data-slide="five" class="dense">
<p class="eb">Prompt រូបភាព</p>
<h2>រូបល្អ ត្រូវប្រាប់ 5 យ៉ាង</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>អ្វី</h3><p>សាប៊ូក្លិនម្លិះ 1 ដុំ</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>នៅឯណា</h3><p>លើតុឈើពណ៌ស្រាល</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ពន្លឺ</h3><p>ពន្លឺព្រះអាទិត្យពេលព្រឹក</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>មុំថត</h3><p>ថតពីមុខ ជិតបន្តិច</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ទំហំ</h3><p>4:5 ទុកកន្លែងទំនេរខាងលើ</p></div></div>
</div>
</section>
` },
{ id: "gpt", group: "បង្កើតរូប", title: "បង្កើតរូបក្នុង ChatGPT", html: `
<section data-slide="gpt" class="dense">
<p class="eb">ChatGPT · រូបថ្មី</p>
<h2>បង្កើតរូបក្នុង ChatGPT</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក Images</h3></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>សរសេរ Prompt</h3></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ផ្ញើ ហើយរង់ចាំបន្តិច</h3></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Download</h3><p>លើទូរសព្ទ ចុច Save</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>បង្កើតរូបសាប៊ូក្លិនម្លិះ 1 ដុំ លើតុឈើពណ៌ស្រាល មានផ្កាម្លិះនៅក្បែរ ពន្លឺពេលព្រឹក ថតពីមុខ ទំហំ 4:5 ទុកកន្លែងទំនេរខាងលើ។ កុំដាក់អក្សរ។</p></div></div></div>
</div>
</section>
` },
{ id: "gptedit", group: "បង្កើតរូប", title: "យករូបផលិតផលពិត មកប្ដូរផ្ទៃខាងក្រោយ", html: `
<section data-slide="gptedit" class="dense">
<p class="eb">ChatGPT · កែរូបអ្នក</p>
<h2>យករូបផលិតផលពិត មកប្ដូរផ្ទៃខាងក្រោយ</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ថតរូបដោយទូរសព្ទ</h3></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច + ហើយដាក់រូប</h3></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ប្រាប់អ្វីប្ដូរ និងអ្វីមិនប្ដូរ</h3></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ប្រៀបធៀបជាមួយរូបដើម</h3></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>ប្ដូរតែផ្ទៃខាងក្រោយ ឲ្យទៅជាតុឈើពណ៌ស្រាល មានពន្លឺពេលព្រឹក។ កុំប្ដូររូបរាង ពណ៌ ឬស្លាករបស់សាប៊ូ។ ទំហំ 4:5។</p></div></div></div>
</div>
</section>
` },
{ id: "gem", group: "បង្កើតរូប", title: "បង្កើតរូបក្នុង Gemini", html: `
<section data-slide="gem" class="dense">
<p class="eb">Gemini · រូបភាព</p>
<h2>បង្កើតរូបក្នុង Gemini</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើក gemini.google.com</h3><p>បើករបារខាងឆ្វេង ហើយចុច Images</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ជ្រើសគំរូ ឬសរសេរ Prompt</h3><p>ប្រើ Prompt ដដែល ដើម្បីប្រៀបធៀប</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ដាក់រូបរបស់អ្នក បើចង់កែ</h3><p>ត្រូវអាយុ 18 ឆ្នាំឡើង</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ចុច Submit</h3><p>រួចសួរបន្ត ដើម្បីកែ</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ចុច Download full size</h3><p>រក្សាទុកក្នុងទូរសព្ទ ឬកុំព្យូទ័រ</p></div></div>
</div>
</section>
` },
{ id: "text", group: "បង្កើតរូប", title: "កុំឲ្យ AI សរសេរអក្សរខ្មែរលើរូប", html: `
<section data-slide="text" class="big">
<p class="eb">អក្សរលើរូប</p>
<h2>កុំឲ្យ AI សរសេរអក្សរខ្មែរលើរូប</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ ងាយខុស</h3><p>សុំ AI ដាក់អក្សរខ្មែរ និងតម្លៃ ក្នុងរូបតែម្ដង</p></div><div class="card a good" style="--i:2"><h3>✓ ធ្វើបែបនេះ</h3><p>សុំរូបគ្មានអក្សរ រួចដាក់អក្សរក្នុង Canva ឬ CapCut</p></div></div>
</div>
</section>
` },
{ id: "gemvid", group: "បង្កើតវីដេអូ", title: "បង្កើតវីដេអូក្នុង Gemini", html: `
<section data-slide="gemvid" class="dense">
<p class="eb">Gemini · វីដេអូ</p>
<h2>បង្កើតវីដេអូក្នុង Gemini</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើករបារខាងឆ្វេង</h3><p>ចុច Create video។ លើទូរសព្ទ៖ Menu រួច Videos</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ចុច Add image</h3><p>ដាក់រូបសាប៊ូ ដែលធ្វើរួច</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>សរសេរ Prompt</h3><p>ចលនា 1 និងសំឡេង</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ចុច Submit</h3><p>រង់ចាំប៉ុន្មាននាទី</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ចុច Share រួច Download video</h3><p>រក្សាទុកក្នុងទូរសព្ទ ឬកុំព្យូទ័រ</p></div></div>
</div>
</section>
` },
{ id: "flow", group: "បង្កើតវីដេអូ", title: "វិធីមិនអស់លុយ៖ ប្រើ Google Flow", html: `
<section data-slide="flow" class="dense">
<p class="eb">Google Flow · មិនអស់លុយ</p>
<h2>វិធីមិនអស់លុយ៖ ប្រើ Google Flow</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើក labs.google/fx/tools/flow</h3><p>ក្នុង Chrome លើកុំព្យូទ័រ ហើយបើក Project ថ្មី</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ចុចឈ្មោះ Model រួច Video</h3><p>ចុច Frames ដើម្បីចាប់ផ្ដើមពីរូប</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ដាក់រូបលើ Add start frame</h3><p>រួចសរសេរចលនា 1</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ជ្រើសទំហំ ចំនួន និងប្រវែង</h3><p>ចាប់ផ្ដើមពី 1 វីដេអូ</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ចុច Generate</h3><p>រង់ចាំ ហើយមើលលទ្ធផល</p></div></div>
</div>
</section>
` },
{ id: "ex1", group: "សាកធ្វើ និងកិច្ចការផ្ទះ", title: "ធ្វើរូប 1 និងវីដេអូ 1", html: `
<section data-slide="ex1" class="dense">
<p class="eb">លំហាត់ · ប្រហែល 20 នាទី</p>
<h2>ធ្វើរូប 1 និងវីដេអូ 1</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ថតផលិតផល 1</h3></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ឲ្យ AI ប្ដូរផ្ទៃខាងក្រោយ</h3><p>ChatGPT ឬ Gemini</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>យករូបនោះទៅ Google Flow</h3><p>ហើយដាក់ Prompt នេះ</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>មើលឲ្យចប់</h3></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>កាមេរ៉ាចូលជិតផលិតផលយឺតៗ។ មានភ្លេងស្រាល។ កុំប្ដូររូបរាង ពណ៌ ឬស្លាករបស់ផលិតផល។ កុំដាក់អក្សរ។</p></div></div></div>
</div>
</section>
` },
{ id: "home", group: "សាកធ្វើ និងកិច្ចការផ្ទះ", title: "រូប 3 និងវីដេអូ 1 ក្នុងស្ទីលតែ 1", html: `
<section data-slide="home">
<p class="eb">កិច្ចការផ្ទះ</p>
<h2>រូប 3 និងវីដេអូ 1 ក្នុងស្ទីលតែ 1</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>រូប 3</h3><p>ពន្លឺ និងពណ៌ដូចគ្នា មើលទៅជាឈុតតែ 1</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>អក្សរខ្មែរ</h3><p>ចំណងជើង តម្លៃ និងលេខទំនាក់ទំនង</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>វីដេអូ 1</h3><p>មានចលនា 1 និងសំឡេង</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "សាកធ្វើ និងកិច្ចការផ្ទះ", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>ប្រាប់ 5 យ៉ាង</h3></div><div class="card a" style="--i:2"><p class="n">2</p><h3>ផលិតផលត្រូវពិត</h3></div><div class="card a" style="--i:3"><p class="n">3</p><h3>វីដេអូ 1 ចលនា 1</h3></div></div>
</div>
</section>
` },
];
