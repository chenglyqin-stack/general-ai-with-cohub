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
{ id: "num", group: "ធ្វើតារាង និងស្លាយ", title: "សាក 3 យ៉ាងនេះ ដើម្បីដឹងថាតារាងបូកត្រូវ", html: `
<section data-slide="num" class="dense">
<p class="eb">ឆែកលេខមុនប្រើ</p>
<h2>សាក 3 យ៉ាងនេះ ដើម្បីដឹងថាតារាងបូកត្រូវ</h2>
<div class="body">
<div class="step a" style="--i:1"><p class="n">1</p><div class="t wide"><h3>វាយលេខងាយៗ</h3><p>ចំណូល 100 ចំណាយ 30 ត្រូវនៅសល់ 70</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t wide"><h3>បូកខ្លួនឯង 3 ជួរ</h3><p>ប្រើម៉ាស៊ីនគិតលេខក្នុងទូរសព្ទ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t wide"><h3>បន្ថែម 1 ជួរថ្មី</h3><p>មើលថា សរុបប្ដូរតាមទេ</p></div></div>
</div>
</section>
` },
{ id: "sum", group: "យកទៅប្រើ និងសង្ខេប", title: "មុនធ្វើជាក់ស្តែង សូមចាំ 2 ចំណុចនេះ", html: `
<section data-slide="sum" class="big">
<p class="eb">សង្ខេបអ្វីដែលទើបរៀន</p>
<h2>មុនធ្វើជាក់ស្តែង សូមចាំ 2 ចំណុចនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>AI បូកលេខឲ្យ តែអ្នកត្រូវឆែក</h3><p>លេខខុសតែ 1 អាចធ្វើឲ្យអ្នកគិតលុយខុស</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>ឆែកតាម 3 យ៉ាងងាយៗ</h3><p>វាយលេខងាយៗ បូកខ្លួនឯង 3 ជួរ និងបន្ថែម 1 ជួរថ្មី</p></div></div>
</div>
</section>
` },
{ id: "real", group: "យកទៅប្រើ និងសង្ខេប", title: "ការអនុវត្តជាក់ស្តែង", html: `
<section data-slide="real" class="stmt">
<h2>ការអនុវត្តជាក់ស្តែង</h2>
<p>Real Practice</p>
</section>
` },
{ id: "who", group: "យកទៅប្រើ និងសង្ខេប", title: "សិស្ស និស្សិត៖ ត្រូវធ្វើស្លាយបង្ហាញជាក្រុម", html: `
<section data-slide="who" class="dense qa r0">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ</h2>
<div class="whos"><button class="who on" data-go="who"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg>សិស្ស និស្សិត</button><button class="who" data-go="who-office"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg>បុគ្គលិកការិយាល័យ</button><button class="who" data-go="who-seller"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg>អ្នកលក់</button></div>
<div class="body"><div class="q-in"><p class="q-why">ត្រូវធ្វើស្លាយបង្ហាញជាក្រុម</p><p class="k">អ្នកសរសេរ Prompt នេះ</p><div class="say">សូមធ្វើស្លាយ 6 ទំព័រ អំពីការសន្សំទឹក។ 1 ទំព័រ មានតែ 3 ចំណុច។ ទំព័រចុងក្រោយ ដាក់ប្រភព។</div><button class="cp-s">ចម្លង Prompt</button></div>
<div class="q-out"><p class="k">AI ឆ្លើយ (ឧទាហរណ៍)</p><div class="ans"><p>ស្លាយ 6 ទំព័ររបស់អ្នករួចហើយ៖</p><ol><li>ហេតុអ្វីត្រូវសន្សំទឹក៖ ទឹកមានកំណត់ ថ្លៃទឹកឡើង អ្នកខ្លះខ្វះទឹក</li><li>ទឹកខាតនៅឯណា៖ ក្បាលម៉ាស៊ីនលេច ងូតទឹកយូរ លាងចានបើកទឹកចោល</li><li>សន្សំនៅផ្ទះ៖ បិទទឹកពេលដុសធ្មេញ ជួសជុលកន្លែងលេច ត្រងទឹកភ្លៀង</li><li>សន្សំនៅសាលា៖ បិទក្បាលម៉ាស៊ីន ប្រាប់គ្រូពេលលេច ស្រោចផ្កាពេលព្រឹក</li><li>យើងចាប់ផ្ដើមថ្ងៃនេះ៖ ម្នាក់ធ្វើ 1 យ៉ាង កត់ទុក 7 ថ្ងៃ ប្រាប់គ្រួសារ</li><li>ប្រភព៖ ឈ្មោះ Website និងថ្ងៃដែលបើកអាន</li></ol></div><button class="cp-s alt">ចម្លងចម្លើយ</button></div></div>
</section>
` },
{ id: "who-office", group: "យកទៅប្រើ និងសង្ខេប", title: "បុគ្គលិកការិយាល័យ៖ ប្រជុំចប់ ត្រូវធ្វើកំណត់ហេតុ", html: `
<section data-slide="who" class="dense qa r1">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ</h2>
<div class="whos"><button class="who" data-go="who"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg>សិស្ស និស្សិត</button><button class="who on" data-go="who-office"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg>បុគ្គលិកការិយាល័យ</button><button class="who" data-go="who-seller"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg>អ្នកលក់</button></div>
<div class="body"><div class="q-in"><p class="q-why">ប្រជុំចប់ ត្រូវធ្វើកំណត់ហេតុ</p><p class="k">អ្នកសរសេរ Prompt នេះ</p><p class="att">+ កំណត់ត្រាប្រជុំ</p><div class="say">នេះជាកំណត់ត្រាប្រជុំរបស់ខ្ញុំ។ សូមធ្វើ File Word៖ សម្រេចអ្វី អ្នកណាធ្វើអ្វី ត្រឹមថ្ងៃណា។</div><button class="cp-s">ចម្លង Prompt</button></div>
<div class="q-out"><p class="k">AI ឆ្លើយ (ឧទាហរណ៍)</p><div class="ans"><p>File Word រួចហើយ៖ កំណត់ហេតុប្រជុំ ថ្ងៃទី 5 មករា</p><p>យើងបានសម្រេច៖ លក់សាប៊ូក្លិនថ្មីថ្ងៃទី 23 មករា ទិញ 2 ថែម 1 ហើយចំណាយផ្សាយមិនលើស 50 ដុល្លារ។</p><table><tr><th>ការងារ</th><th>អ្នកធ្វើ</th><th>ត្រឹមថ្ងៃ</th></tr><tr><td>ថតរូបសាប៊ូ 5 សន្លឹក</td><td data-l="អ្នកធ្វើ">ដារ៉ា</td><td data-l="ត្រឹមថ្ងៃ">9 មករា</td></tr><tr><td>សរសេរ Post និងធ្វើផ្ទាំងផ្សាយ</td><td data-l="អ្នកធ្វើ">ស្រីមុំ</td><td data-l="ត្រឹមថ្ងៃ">14 មករា</td></tr><tr><td>ត្រៀមសាប៊ូ 100 ដុំ</td><td data-l="អ្នកធ្វើ">សុខា</td><td data-l="ត្រឹមថ្ងៃ">20 មករា</td></tr></table></div><button class="cp-s alt">ចម្លងចម្លើយ</button></div></div>
</section>
` },
{ id: "who-seller", group: "យកទៅប្រើ និងសង្ខេប", title: "អ្នកលក់៖ មិនដឹងថាទំនិញនៅសល់ប៉ុន្មាន", html: `
<section data-slide="who" class="dense qa r2">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ</h2>
<div class="whos"><button class="who" data-go="who"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg>សិស្ស និស្សិត</button><button class="who" data-go="who-office"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg>បុគ្គលិកការិយាល័យ</button><button class="who on" data-go="who-seller"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg>អ្នកលក់</button></div>
<div class="body"><div class="q-in"><p class="q-why">មិនដឹងថាទំនិញនៅសល់ប៉ុន្មាន</p><p class="k">អ្នកសរសេរ Prompt នេះ</p><div class="say">សូមធ្វើ File Excel កត់ស្តុក៖ ឈ្មោះទំនិញ ចូល លក់ចេញ និងនៅសល់ ដែលគិតដោយខ្លួនឯង។ សល់ក្រោម 5 ឲ្យឡើងពណ៌ក្រហម។</div><button class="cp-s">ចម្លង Prompt</button></div>
<div class="q-out"><p class="k">AI ឆ្លើយ (ឧទាហរណ៍)</p><div class="ans"><p>File Excel រួចហើយ៖ កត់ស្តុកហាង</p><table><tr><th>ឈ្មោះទំនិញ</th><th>ចូល</th><th>លក់ចេញ</th><th>នៅសល់</th></tr><tr><td>សាប៊ូម្លិះ</td><td data-l="ចូល">50</td><td data-l="លក់ចេញ">32</td><td data-l="នៅសល់">18</td></tr><tr><td>សាប៊ូដូង</td><td data-l="ចូល">40</td><td data-l="លក់ចេញ">37</td><td class="low" data-l="នៅសល់">3</td></tr><tr><td>សាប៊ូស្លឹកគ្រៃ</td><td data-l="ចូល">30</td><td data-l="លក់ចេញ">14</td><td data-l="នៅសល់">16</td></tr><tr><td>ប្រអប់កាដូ</td><td data-l="ចូល">20</td><td data-l="លក់ចេញ">18</td><td class="low" data-l="នៅសល់">2</td></tr></table><p>អ្នកវាយតែចំនួនចូល និងលក់ចេញ។ ចំនួននៅសល់ File គិតឲ្យ។ អ្វីដែលសល់ក្រោម 5 ឡើងពណ៌ក្រហម ត្រូវទិញបន្ថែម។</p></div><button class="cp-s alt">ចម្លងចម្លើយ</button></div></div>
</section>
` },
{ id: "recap", group: "យកទៅប្រើ និងសង្ខេប", title: "មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមចាំ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><p class="n">1</p><h3>អានឯកសារ សុំលេខទំព័រ</h3><p>យើងបើកមើលបាន ថាវានិយាយត្រូវទេ</p></div><div class="card a" style="--i:2"><p class="n">2</p><h3>ធ្វើតារាង សាកលេខងាយៗ</h3><p>ចំណូល 100 ចំណាយ 30 នៅសល់ 70</p></div><div class="card a" style="--i:3"><p class="n">3</p><h3>ធ្វើស្លាយ កែអក្សរសិន</h3><p>កែអក្សរឲ្យត្រូវ ទើបឲ្យវាធ្វើស្លាយ</p></div></div>
</div>
</section>
` },
];
