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
{ id: "who", group: "យកទៅប្រើ និងសង្ខេប", title: "សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ", html: `
<section data-slide="who" class="dense">
<p class="eb">យកទៅប្រើពិត</p>
<h2>សិស្ស បុគ្គលិក និងអ្នកលក់ ឲ្យ AI ធ្វើឯកសារអ្វីបានខ្លះ</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1;padding:44px 40px;gap:22px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-graduationcap"/></svg><h3>សិស្ស និស្សិត</h3></div><p style="font-size:36px;line-height:1.65">ត្រូវធ្វើស្លាយបង្ហាញជាក្រុម</p><p style="font-size:36px;line-height:1.65;color:#1f6d39"><b>ទទួលបាន៖</b> ស្លាយ 6 ទំព័រ យកទៅកែ និងបង្ហាញបាន</p></div><div class="card a" style="--i:2;padding:44px 40px;gap:22px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M60 28h92l48 48v152H60ZM148 28v52h52M92 132h72M92 172h72" /></svg><h3>បុគ្គលិកការិយាល័យ</h3></div><p style="font-size:36px;line-height:1.65">ប្រជុំចប់ ត្រូវធ្វើកំណត់ហេតុ</p><p style="font-size:36px;line-height:1.65;color:#1f6d39"><b>ទទួលបាន៖</b> កំណត់ហេតុប្រជុំ 1 ទំព័រ ផ្ញើបាន</p></div><div class="card a" style="--i:3;padding:44px 40px;gap:22px"><div style="display:flex;gap:18px;align-items:center"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>អ្នកលក់</h3></div><p style="font-size:36px;line-height:1.65">មិនដឹងថាទំនិញនៅសល់ប៉ុន្មាន</p><p style="font-size:36px;line-height:1.65;color:#1f6d39"><b>ទទួលបាន៖</b> តារាងស្តុក ដឹងថាអ្វីជិតអស់</p></div></div>
</div>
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
