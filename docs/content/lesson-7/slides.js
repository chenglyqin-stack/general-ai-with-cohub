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
{ id: "goals", group: "បង្កើតរូប", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M36 52h184v152H36ZM36 176l52-52 44 44 24-24 64 60M160 104h.1" /></svg><h3>បង្កើតរូបដោយសរសេរប្រាប់</h3><p>ធ្វើក្នុង ChatGPT និង Gemini</p></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-tool"/></svg><h3>ធ្វើផ្ទាំងផ្សាយពីរូបទូរសព្ទ</h3><p>ប្ដូរផ្ទៃខាងក្រោយ ហើយដាក់តម្លៃ</p></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M28 68h140v120H28ZM168 112l60-32v96l-60-32" /></svg><h3>បង្កើតវីដេអូខ្លី</h3><p>យករូបនោះ ធ្វើឲ្យមានចលនា</p></div></div>
</div>
</section>
` },
{ id: "five", group: "បង្កើតរូប", title: "ចង់បានរូបស្អាត ប្រាប់ AI 5 យ៉ាងនេះ", html: `
<section data-slide="five" class="dense">
<p class="eb">របៀបសរសេរ Prompt រូបភាព</p>
<h2>ចង់បានរូបស្អាត ប្រាប់ AI 5 យ៉ាងនេះ</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>ចង់បានរូបអ្វី</h3><p>សាប៊ូក្លិនម្លិះ 1 ដុំ</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ដាក់នៅកន្លែងណា</h3><p>លើតុឈើ មានផ្កាម្លិះនៅក្បែរ</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ចង់បានពន្លឺបែបណា</h3><p>ពន្លឺព្រះអាទិត្យពេលព្រឹក</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ថតពីខាងណា</h3><p>ថតពីមុខ ជិតបន្តិច</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>យកទៅដាក់នៅទីណា</h3><p>Facebook ប្រើ 4:5 ហើយ TikTok ប្រើ 9:16</p></div></div>
</div>
</section>
` },
{ id: "gpt", group: "បង្កើតរូប", title: "បង្កើតរូបក្នុង ChatGPT", html: `
<section data-slide="gpt" class="dense">
<p class="eb">ChatGPT បង្កើតរូបថ្មី</p>
<h2>បង្កើតរូបក្នុង ChatGPT</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក Images</h3><p>នៅរបារខាងឆ្វេង ឬសរសេរក្នុងឆាតធម្មតា</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ដាក់ Prompt ខាងស្ដាំ</h3><p>ប្ដូរសាប៊ូ ជាទំនិញរបស់អ្នក</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ផ្ញើ ហើយរង់ចាំបន្តិច</h3><p>មើលរូប រួចប្រាប់អ្វីដែលចង់កែ</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Download</h3><p>លើទូរសព្ទ ចុច Save</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>បង្កើតរូបសាប៊ូក្លិនម្លិះ 1 ដុំ លើតុឈើ មានផ្កាម្លិះនៅក្បែរ ពន្លឺពេលព្រឹក ថតពីមុខ ទំហំ 4:5។ ទុកកន្លែងទំនេរខាងលើ សម្រាប់ដាក់អក្សរ។</p></div></div></div>
</div>
</section>
` },
{ id: "gptedit", group: "បង្កើតរូប", title: "យករូបផលិតផលពីទូរសព្ទ មកប្ដូរផ្ទៃខាងក្រោយ", html: `
<section data-slide="gptedit" class="dense">
<p class="eb">ChatGPT កែរូបរបស់អ្នក</p>
<h2>យករូបផលិតផលពីទូរសព្ទ មកប្ដូរផ្ទៃខាងក្រោយ</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ថតរូបដោយទូរសព្ទ</h3><p>ឲ្យច្បាស់ នៅកន្លែងមានពន្លឺគ្រប់</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច + ហើយដាក់រូបនោះ</h3><p>ក្នុងឆាតថ្មី</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>ប្រាប់ថាប្ដូរអ្វី ទុកអ្វី</h3><p>ប្ដូរតែផ្ទៃខាងក្រោយ ទុកផលិតផលដដែល</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>មើលជាមួយរូបដើម</h3><p>រូបរាង ពណ៌ និងស្លាក ត្រូវដូចគ្នា</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>ប្ដូរតែផ្ទៃខាងក្រោយ ឲ្យទៅជាតុឈើពណ៌ស្រាល មានពន្លឺពេលព្រឹក។ កុំប្ដូររូបរាង ពណ៌ ឬស្លាករបស់សាប៊ូ។ ទំហំ 4:5។</p></div></div></div>
</div>
</section>
` },
{ id: "gem", group: "បង្កើតរូប", title: "បង្កើតរូបក្នុង Gemini", html: `
<section data-slide="gem" class="dense">
<p class="eb">Gemini បង្កើតរូប</p>
<h2>បង្កើតរូបក្នុង Gemini</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើក gemini.google.com</h3><p>បើករបារខាងឆ្វេង ហើយចុច Images</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ដាក់ Prompt ដដែល</h3><p>យើងនឹងបានរូប 2 មកប្រៀបធៀប</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ដាក់រូបរបស់អ្នក បើចង់កែ</h3><p>ត្រូវមានអាយុ 18 ឆ្នាំឡើង</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ចុច Submit</h3><p>ចង់កែអ្វី សរសេរប្រាប់បន្ត</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ចុច Download full size</h3><p>រក្សាទុកក្នុងទូរសព្ទ ឬកុំព្យូទ័រ</p></div></div>
</div>
</section>
` },
{ id: "text", group: "បង្កើតរូប", title: "ចង់ដាក់អក្សរខ្មែរ? ដាក់ក្នុង Canva ទើបអានច្បាស់", html: `
<section data-slide="text" class="big">
<p class="eb">ដាក់អក្សរខ្មែរលើរូប</p>
<h2>ចង់ដាក់អក្សរខ្មែរ? ដាក់ក្នុង Canva ទើបអានច្បាស់</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ ងាយខុស</h3><p>ឲ្យ AI ដាក់អក្សរខ្មែរ និងតម្លៃ ក្នុងរូបតែម្ដង</p><p class="small">ជើងអក្សរអាចខុស ហើយគេអានមិនយល់</p></div><div class="card a good" style="--i:2"><h3>✓ ធ្វើបែបនេះវិញ</h3><p>ឲ្យ AI ធ្វើតែរូប រួចយើងដាក់ឈ្មោះ និងតម្លៃ ក្នុង Canva ឬ CapCut</p><p class="small">អក្សរត្រូវ ហើយកែតម្លៃពេលណាក៏បាន</p></div></div>
</div>
</section>
` },
{ id: "gemvid", group: "បង្កើតវីដេអូ", title: "ធ្វើឲ្យរូបមានចលនា ក្នុង Gemini", html: `
<section data-slide="gemvid" class="dense">
<p class="eb">Gemini បង្កើតវីដេអូ</p>
<h2>ធ្វើឲ្យរូបមានចលនា ក្នុង Gemini</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើករបារខាងឆ្វេង</h3><p>ចុច Create video។ លើទូរសព្ទ៖ Menu រួច Videos</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ចុច Add image</h3><p>ដាក់រូបសាប៊ូ ដែលយើងធ្វើរួច</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>សរសេរថាចង់ឲ្យធ្វើចលនាអ្វី</h3><p>«កាមេរ៉ាចូលជិតសាប៊ូយឺតៗ មានភ្លេងស្រាល»</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ចុច Submit</h3><p>រង់ចាំប៉ុន្មាននាទី</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ចុច Share រួច Download video</h3><p>រក្សាទុកក្នុងទូរសព្ទ ឬកុំព្យូទ័រ</p></div></div>
</div>
</section>
` },
{ id: "flow", group: "បង្កើតវីដេអូ", title: "មិនចង់បង់លុយ? ធ្វើវីដេអូក្នុង Google Flow", html: `
<section data-slide="flow" class="dense">
<p class="eb">Google Flow មិនអស់លុយ</p>
<h2>មិនចង់បង់លុយ? ធ្វើវីដេអូក្នុង Google Flow</h2>
<div class="body">
<div class="step a tight" style="--i:1"><p class="n">1</p><div class="t wide"><h3>បើក labs.google/fx/tools/flow</h3><p>ក្នុង Chrome លើកុំព្យូទ័រ ហើយបើក Project ថ្មី</p></div></div><div class="step a tight" style="--i:2"><p class="n">2</p><div class="t wide"><h3>ចុចឈ្មោះ Model រួច Video</h3><p>ចុច Frames ដើម្បីចាប់ផ្ដើមពីរូប</p></div></div><div class="step a tight" style="--i:3"><p class="n">3</p><div class="t wide"><h3>ដាក់រូបលើ Add start frame</h3><p>រួចសរសេរចលនា 1</p></div></div><div class="step a tight" style="--i:4"><p class="n">4</p><div class="t wide"><h3>ជ្រើសទំហំ ចំនួន និងប្រវែង</h3><p>ចាប់ផ្ដើមពី 1 វីដេអូ</p></div></div><div class="step a tight" style="--i:5"><p class="n">5</p><div class="t wide"><h3>ចុច Generate</h3><p>រង់ចាំ ហើយមើលលទ្ធផល</p></div></div>
</div>
</section>
` },
{ id: "real", group: "ធ្វើពិត តាមជំហាន", title: "ធ្វើផ្ទាំងផ្សាយលក់កាហ្វេ ពីរូបថតពិត", html: `
<section data-slide="real" class="dense">
<p class="eb">ឧទាហរណ៍ពិត</p>
<h2>ធ្វើផ្ទាំងផ្សាយលក់កាហ្វេ ពីរូបថតពិត</h2>
<div class="body">
<div class="row"><div class="a" style="--i:1;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">1</p><p style="font-size:30px;font-weight:600;line-height:1.45">ដាក់រូបពីទូរសព្ទ និង Prompt ចូល ChatGPT</p></div><div class="a" style="--i:2;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">2</p><p style="font-size:30px;font-weight:600;line-height:1.45">បើក Canva ដាក់ឈ្មោះ តម្លៃ និងរបៀបកុម្ម៉ង់</p></div><div class="a" style="--i:3;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">3</p><p style="font-size:30px;font-weight:600;line-height:1.45">ចុច Download ហើយបង្ហោះលើ Facebook</p></div></div><div class="row" style="gap:40px;margin-top:12px"><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k">Prompt ដែលចម្លងទៅប្រើបាន</p><div class="say a" style="--i:4;padding:28px 36px"><p style="font-size:36px;line-height:1.65">នេះជារូបកាហ្វេរបស់ខ្ញុំ។ ធ្វើឲ្យរូបភ្លឺ និងច្បាស់ជាងមុន។ ទុកពែង កាហ្វេ និងតុ ឲ្យនៅដដែល។ កុំដាក់អក្សរក្នុងរូប។ ទំហំការ៉េ 1:1។</p></div><div class="ans a" style="--i:6;padding:20px 32px"><p style="font-size:30px;line-height:1.55"><b>មិនទាន់ពេញចិត្ត? សរសេរបន្តថា៖</b> «ធ្វើឲ្យភ្លឺតិចជាងនេះ ឲ្យមើលទៅធម្មជាតិ»</p></div></div><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k" style="color:#1f6d39">គំរូលទ្ធផលដែលចេញមក</p><div class="a" style="--i:5;display:flex;gap:24px;align-items:flex-start"><div style="flex:1"><p style="font-size:28px;font-weight:700;color:#1e7a74;margin-bottom:10px">1. រូបថតដើម</p><a class="pic" href="assets/pics/coffee-photo.webp" target="_blank"><img src="assets/pics/coffee-photo.webp" width="600" height="400" alt="រូបថតពិតនៃកាហ្វេ 1 ពែង" style="width:100%;height:440px;object-fit:cover;border-radius:16px"></a></div><div style="flex:1"><p style="font-size:28px;font-weight:700;color:#1f6d39;margin-bottom:10px">2. ផ្ទាំងផ្សាយ</p><a class="pic" href="assets/pics/coffee-poster.webp" target="_blank"><img src="assets/pics/coffee-poster.webp" width="1080" height="1080" alt="ផ្ទាំងផ្សាយកាហ្វេក្ដៅ 6000 រៀល" style="width:100%;height:440px;object-fit:contain;object-position:left top"></a></div></div></div></div>
</div>
</section>
` },
{ id: "who", group: "ធ្វើពិត តាមជំហាន", title: "សិស្ស បុគ្គលិក និងអ្នកលក់ បង្កើតរូបអ្វីបានខ្លះ", html: `
<section data-slide="who" class="dense">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ បង្កើតរូបអ្វីបានខ្លះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg><h3>សិស្ស និស្សិត</h3></div><p style="font-size:30px;line-height:1.6">ត្រូវការរូបដាក់ក្នុងស្លាយសាលា</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">បង្កើតរូបគំនូរងាយៗ បង្ហាញវដ្តទឹក៖ សមុទ្រ ពពក ភ្លៀង និងទន្លេ។ ផ្ទៃពណ៌ស។ កុំដាក់អក្សរ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> រូបសម្រាប់ស្លាយ រួចដាក់ឈ្មោះខ្មែរខ្លួនឯង</p></div><div class="card a" style="--i:2;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>បុគ្គលិកការិយាល័យ</h3></div><p style="font-size:30px;line-height:1.6">ក្រុមហ៊ុនធ្វើកម្មវិធី ត្រូវការផ្ទាំងអញ្ជើញ</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">បង្កើតផ្ទៃខាងក្រោយ សម្រាប់ពិធីជប់លៀងចុងឆ្នាំ ពណ៌បៃតង និងមាស។ ទុកកណ្ដាលទំនេរ។ កុំដាក់អក្សរ។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> ផ្ទៃផ្ទាំងអញ្ជើញ ដាក់ថ្ងៃ និងទីកន្លែងក្នុង Canva</p></div><div class="card a" style="--i:3;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>អ្នកលក់</h3></div><p style="font-size:30px;line-height:1.6">ចង់ឲ្យរូបម្ហូបមើលទៅឆ្ងាញ់</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">នេះជារូបបាយសាច់ជ្រូករបស់ខ្ញុំ។ ធ្វើឲ្យភ្លឺជាងមុន ប្ដូរតុឲ្យស្អាត។ ទុកម្ហូបឲ្យនៅដដែល។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> រូបម្ហូបស្អាត ដាក់ក្នុង Facebook ឬម៉ឺនុយ</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "ធ្វើពិត តាមជំហាន", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>ធ្វើរូប ប្រាប់ 5 យ៉ាង</h3><p>រូបអ្វី នៅកន្លែងណា ពន្លឺ ថតពីខាងណា យកទៅដាក់ណា</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>លក់ពិត ប្រើរូបទំនិញពិត</h3><p>AI ប្ដូរផ្ទៃខាងក្រោយ យើងដាក់អក្សរ</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>វីដេអូ 1 មានចលនា 1</h3><p>ចាប់ផ្ដើមពីរូបស្អាតដែលមានស្រាប់</p></div></div>
</div>
</section>
` },
];
