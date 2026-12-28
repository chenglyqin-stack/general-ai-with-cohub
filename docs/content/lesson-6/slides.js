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
{ id: "goals", group: "ឲ្យ AI អានឯកសារ", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>ឲ្យ AI អានឯកសារវែង</h3><p>30 ទំព័រ សង្ខេបមកនៅ 5 ចំណុច</p></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-chart"/></svg><h3>ធ្វើតារាងចំណូលចំណាយ</h3><p>វាបូកលេខឲ្យ មិនបាច់ចេះ Excel</p></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true"><use href="#i-play"/></svg><h3>ធ្វើស្លាយណែនាំទំនិញ</h3><p>5 ទំព័រ អំពីផលិតផលរបស់អ្នក</p></div></div>
</div>
</section>
` },
{ id: "read", group: "ឲ្យ AI អានឯកសារ", title: "ដាក់ឯកសារចូល Claude ហើយឲ្យវាសង្ខេបជាខ្មែរ", html: `
<section data-slide="read" class="dense">
<p class="eb">អានឯកសារវែង</p>
<h2>ដាក់ឯកសារចូល Claude ហើយឲ្យវាសង្ខេបជាខ្មែរ</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក claude.ai</h3><p>ហើយចុច New chat</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច + ហើយជ្រើសឯកសារ</h3><p>ដាក់ PDF, Word ឬរូបថតក្រដាសក៏បាន</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>សុំឲ្យវាសង្ខេប</h3><p>ប្រាប់ថាចង់បានប៉ុន្មានចំណុច</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>សួរបន្តពីអ្វីដែលចង់ដឹង</h3><p>«ចំណុចទី 2 នៅទំព័រណា?»</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមអានឯកសារនេះ ហើយសង្ខេបជា 5 ចំណុច ជាភាសាខ្មែរងាយៗ។ ដាក់លេខទំព័រក្រោយចំណុចនីមួយៗ។ អ្វីដែលមិនមានក្នុងឯកសារ កុំបន្ថែម។</p></div></div></div>
</div>
</section>
` },
{ id: "sheet", group: "ធ្វើតារាង និងស្លាយ", title: "ឲ្យ Claude ធ្វើ File Excel កត់ចំណូលចំណាយ", html: `
<section data-slide="sheet" class="dense">
<p class="eb">ធ្វើតារាង Excel</p>
<h2>ឲ្យ Claude ធ្វើ File Excel កត់ចំណូលចំណាយ</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>បើក New chat ក្នុង Claude</h3><p>ប្រើលើកុំព្យូទ័រ មើលស្រួលជាង</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ផ្ញើ Prompt ខាងស្ដាំ</h3><p>ប្រាប់ថាចង់បានជួរអ្វីខ្លះ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>រង់ចាំ ហើយបើកមើល</h3><p>វាធ្វើ File ឲ្យក្នុងឆាត</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Download</h3><p>បើកក្នុង Excel ឬ Google Sheets</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a long" style="--i:1"><p>សូមធ្វើ File Excel កត់ចំណូលចំណាយ សម្រាប់ហាងសាប៊ូ។ មាន ថ្ងៃខែ មុខទំនិញ ចំណូល ចំណាយ និងលុយនៅសល់ ដែលគិតដោយខ្លួនឯង។ បូកសរុបប្រចាំខែ។ ដាក់ឧទាហរណ៍ 3 ជួរ ហើយពន្យល់របៀបគិតឲ្យងាយ។</p></div></div></div>
</div>
</section>
` },
{ id: "num", group: "ធ្វើតារាង និងស្លាយ", title: "សាក 3 យ៉ាងនេះ ដើម្បីដឹងថាតារាងបូកត្រូវ", html: `
<section data-slide="num" class="dense">
<p class="eb">ឆែកលេខមុនប្រើ</p>
<h2>សាក 3 យ៉ាងនេះ ដើម្បីដឹងថាតារាងបូកត្រូវ</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>វាយលេខងាយៗ</h3><p>ចំណូល 100 ចំណាយ 30 ត្រូវនៅសល់ 70</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>បូកខ្លួនឯង 3 ជួរ</h3><p>ប្រើម៉ាស៊ីនគិតលេខក្នុងទូរសព្ទ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>បន្ថែម 1 ជួរថ្មី</h3><p>មើលថា សរុបប្ដូរតាមទេ</p></div></div>
</div>
</section>
` },
{ id: "slides", group: "ធ្វើតារាង និងស្លាយ", title: "ឲ្យ Gemini ធ្វើស្លាយ 5 ទំព័រ ណែនាំទំនិញរបស់អ្នក", html: `
<section data-slide="slides" class="dense">
<p class="eb">ធ្វើស្លាយក្នុង Gemini</p>
<h2>ឲ្យ Gemini ធ្វើស្លាយ 5 ទំព័រ ណែនាំទំនិញរបស់អ្នក</h2>
<div class="body">
<div class="row" style="gap:48px;align-items:center"><div style="flex:6;display:flex;flex-direction:column;gap:20px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>សួរសិនថាគួរនិយាយអ្វីខ្លះ</h3><p>«5 ទំព័រ គួរនិយាយពីអ្វី?» រួចកែ</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ចុច Add files ហើយជ្រើស Canvas</h3><p>ក្នុង gemini.google.com</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>សរសេរ «សូមធ្វើជាស្លាយ»</h3><p>រួចចុច Submit</p></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>ចុច Share & export</h3><p>ជ្រើស Export to Slides ឬ PDF</p></div></div></div><div style="flex:5;display:flex;flex-direction:column;gap:24px"><div class="say a" style="--i:1"><p>សូមធ្វើស្លាយ 5 ទំព័រ ណែនាំសាប៊ូធ្វើដោយដៃរបស់ខ្ញុំ៖ ហាងយើង ផលិតផល ហេតុអ្វីគេចូលចិត្ត តម្លៃ និងរបៀបទិញ។ 1 ទំព័រ មិនលើស 3 ចំណុច។</p></div></div></div>
</div>
</section>
` },
{ id: "fileone", group: "ធ្វើពិត តាមជំហាន", title: "សៀវភៅណែនាំបុគ្គលិក 3 ទំព័រ សង្ខេបមក 5 ចំណុច", html: `
<section data-slide="fileone" class="dense">
<p class="eb">ឯកសារពិត</p>
<h2>សៀវភៅណែនាំបុគ្គលិក 3 ទំព័រ សង្ខេបមក 5 ចំណុច</h2>
<div class="body">
<div class="row" style="gap:44px;align-items:flex-start"><div class="a" style="--i:1;flex:1;min-width:0;display:flex;flex-direction:column;gap:14px"><p style="font-size:32px;font-weight:700;line-height:1.5;color:#1e7a74">1. ឯកសារដែលយើងដាក់ចូល</p><a class="pic" href="assets/pics/staff-handbook.webp" target="_blank"><img src="assets/pics/staff-handbook.webp" width="1212" height="899" alt="1. ឯកសារដែលយើងដាក់ចូល" style="max-width:100%;max-height:640px;width:auto;height:auto;align-self:flex-start;border:2px solid #b9cfc6"></a></div><div class="a" style="--i:2;flex:1;min-width:0;display:flex;flex-direction:column;gap:14px"><p style="font-size:32px;font-weight:700;line-height:1.5;color:#1f6d39">2. លទ្ធផលដែលយើងចង់បាន</p><a class="pic" href="assets/pics/staff-handbook-khmer.webp" target="_blank"><img src="assets/pics/staff-handbook-khmer.webp" width="1212" height="707" alt="2. លទ្ធផលដែលយើងចង់បាន" style="max-width:100%;max-height:640px;width:auto;height:auto;align-self:flex-start;border:2px solid #2f8a4c"></a></div></div>
</div>
</section>
` },
{ id: "real", group: "ធ្វើពិត តាមជំហាន", title: "កត់លុយហាង 1 ថ្ងៃ ហើយដឹងភ្លាមថាចំណេញប៉ុន្មាន", html: `
<section data-slide="real" class="dense">
<p class="eb">ឧទាហរណ៍ពិត</p>
<h2>កត់លុយហាង 1 ថ្ងៃ ហើយដឹងភ្លាមថាចំណេញប៉ុន្មាន</h2>
<div class="body">
<div class="row"><div class="a" style="--i:1;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">1</p><p style="font-size:30px;font-weight:600;line-height:1.45">សរសេរលេខលក់ដូរថ្ងៃនេះ</p></div><div class="a" style="--i:2;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">2</p><p style="font-size:30px;font-weight:600;line-height:1.45">ឲ្យ Claude ធ្វើតារាង និងបូកលេខ</p></div><div class="a" style="--i:3;flex:1;display:flex;gap:16px;align-items:center"><p class="n" style="width:52px;height:52px;line-height:52px;font-size:28px;flex:none">3</p><p style="font-size:30px;font-weight:600;line-height:1.45">ចុច Download ទុកប្រើរាល់ថ្ងៃ</p></div></div><div class="row" style="gap:40px;margin-top:12px"><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k">Prompt ដែលចម្លងទៅប្រើបាន</p><div class="say a" style="--i:4;padding:28px 36px"><p style="font-size:33px;line-height:1.65">នេះជាលុយហាងខ្ញុំថ្ងៃនេះ។ លក់សាប៊ូម្លិះ 5 ដុំ បាន 15 ដុល្លារ។ លក់សាប៊ូដូង 4 ដុំ បាន 12 ដុល្លារ។ ទិញប្រេងដូងអស់ 8 ដុល្លារ។ ថ្លៃដឹកអស់ 3 ដុល្លារ។ សូមធ្វើ File Excel មាន ចំណូល ចំណាយ សរុប និងលុយនៅសល់។</p></div><div class="ans a" style="--i:6;padding:20px 32px"><p style="font-size:30px;line-height:1.55"><b>មិនទាន់ពេញចិត្ត? សរសេរបន្តថា៖</b> «បន្ថែមជួរ អ្នកទិញជំពាក់ លុយដែលគេមិនទាន់ឲ្យ»</p></div></div><div style="flex:5;display:flex;flex-direction:column;gap:14px"><p class="k" style="color:#1f6d39">គំរូលទ្ធផលដែលចេញមក</p><a class="pic" href="assets/pics/shop-money-excel.webp" target="_blank"><img class="a" src="assets/pics/shop-money-excel.webp" width="1025" height="738" alt="File Excel ពិត៖ ចំណូល 27 ចំណាយ 11 លុយនៅសល់ 16" style="--i:5;width:100%;height:540px;object-fit:contain;object-position:left top"></a></div></div>
</div>
</section>
` },
{ id: "filetwo", group: "ធ្វើពិត តាមជំហាន", title: "ស្លាយ 5 ទំព័រ ណែនាំសាប៊ូ", html: `
<section data-slide="filetwo" class="dense">
<p class="eb">ឯកសារពិត</p>
<h2>ស្លាយ 5 ទំព័រ ណែនាំសាប៊ូ</h2>
<div class="body">
<div class="row" style="gap:44px;align-items:flex-start"><div class="a" style="--i:1;flex:1;min-width:0;display:flex;flex-direction:column;gap:14px"><p style="font-size:32px;font-weight:700;line-height:1.5;color:#1f6d39">File PowerPoint ពិត បើក ហើយកែអក្សរបាន</p><a class="pic" href="assets/pics/soap-slides.webp" target="_blank"><img src="assets/pics/soap-slides.webp" width="1800" height="686" alt="File PowerPoint ពិត បើក ហើយកែអក្សរបាន" style="max-width:100%;max-height:665px;width:auto;height:auto;align-self:flex-start;border:2px solid #2f8a4c"></a></div></div>
</div>
</section>
` },
{ id: "who", group: "ធ្វើពិត តាមជំហាន", title: "សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ", html: `
<section data-slide="who" class="dense">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg><h3>សិស្ស និស្សិត</h3></div><p style="font-size:30px;line-height:1.6">ត្រូវធ្វើស្លាយបង្ហាញជាក្រុម</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">សូមធ្វើស្លាយ 6 ទំព័រ អំពីការសន្សំទឹក។ 1 ទំព័រ មានតែ 3 ចំណុច។ ទំព័រចុងក្រោយ ដាក់ប្រភព។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> ស្លាយ 6 ទំព័រ យកទៅកែ និងបង្ហាញបាន</p></div><div class="card a" style="--i:2;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>បុគ្គលិកការិយាល័យ</h3></div><p style="font-size:30px;line-height:1.6">ប្រជុំចប់ ត្រូវធ្វើកំណត់ហេតុ</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">នេះជាកំណត់ត្រាប្រជុំរបស់ខ្ញុំ។ សូមធ្វើ File Word៖ សម្រេចអ្វី អ្នកណាធ្វើអ្វី ត្រឹមថ្ងៃណា។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> កំណត់ហេតុប្រជុំ 1 ទំព័រ ផ្ញើបាន</p></div><div class="card a" style="--i:3;padding:32px 32px;gap:16px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>អ្នកលក់</h3></div><p style="font-size:30px;line-height:1.6">មិនដឹងថាទំនិញនៅសល់ប៉ុន្មាន</p><div class="say" style="padding:22px 26px;max-width:none"><p style="font-size:29px;line-height:1.65">សូមធ្វើ File Excel កត់ស្តុក៖ ឈ្មោះទំនិញ ចូល លក់ចេញ និងនៅសល់ ដែលគិតដោយខ្លួនឯង។ សល់ក្រោម 5 ឲ្យឡើងពណ៌ក្រហម។</p></div><p style="font-size:30px;line-height:1.6;color:#1f6d39"><b>ទទួលបាន៖</b> តារាងស្តុក ដឹងថាអ្វីជិតអស់</p></div></div>
</div>
</section>
` },
{ id: "filethree", group: "ធ្វើពិត តាមជំហាន", title: "កំណត់ត្រាប្រជុំ ធ្វើជាឯកសារផ្ញើបាន", html: `
<section data-slide="filethree" class="dense">
<p class="eb">ឯកសារពិត</p>
<h2>កំណត់ត្រាប្រជុំ ធ្វើជាឯកសារផ្ញើបាន</h2>
<div class="body">
<div class="row" style="gap:44px;align-items:flex-start"><div class="a" style="--i:1;flex:1;min-width:0;display:flex;flex-direction:column;gap:14px"><p style="font-size:32px;font-weight:700;line-height:1.5;color:#1e7a74">1. អ្វីដែលយើងកត់លឿនៗ</p><a class="pic" href="assets/pics/meeting-notes.webp" target="_blank"><img src="assets/pics/meeting-notes.webp" width="1212" height="778" alt="1. អ្វីដែលយើងកត់លឿនៗ" style="max-width:100%;max-height:640px;width:auto;height:auto;align-self:flex-start;border:2px solid #b9cfc6"></a></div><div class="a" style="--i:2;flex:1;min-width:0;display:flex;flex-direction:column;gap:14px"><p style="font-size:32px;font-weight:700;line-height:1.5;color:#1f6d39">2. File Word ដែលវារៀបចំឲ្យ</p><a class="pic" href="assets/pics/meeting-minutes.webp" target="_blank"><img src="assets/pics/meeting-minutes.webp" width="1212" height="881" alt="2. File Word ដែលវារៀបចំឲ្យ" style="max-width:100%;max-height:640px;width:auto;height:auto;align-self:flex-start;border:2px solid #2f8a4c"></a></div></div>
</div>
</section>
` },
{ id: "recap", group: "ធ្វើពិត តាមជំហាន", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>អានឯកសារ សុំលេខទំព័រ</h3><p>យើងបើកមើលបាន ថាវានិយាយត្រូវទេ</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>ធ្វើតារាង សាកលេខងាយៗ</h3><p>ចំណូល 100 ចំណាយ 30 នៅសល់ 70</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>ធ្វើស្លាយ កែអក្សរសិន</h3><p>កែអក្សរឲ្យត្រូវ ទើបឲ្យវាធ្វើស្លាយ</p></div></div>
</div>
</section>
` },
];
