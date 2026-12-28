// ស្លាយមេរៀនទី 1 — student slides for lesson 1 (1920×1080 canvas). No teacher notes in here.
COHUB.lesson(1).slides = [
{ id: "cover", group: "ចាប់ផ្ដើម", title: "ស្គាល់ AI ហើយបើកគណនីទាំង 3", html: `
<section data-slide="cover">
<div class="art" style="position:absolute;width:760px;height:1080px;background:#1e7a74;top:50%;right:0;transform:translateY(-50%)">
<div class="ans a" style="--i:1;position:absolute;top:210px;width:560px;left:81px"><p>សួស្ដី! តើអ្នកអាចជួយអ្វីខ្ញុំបាន?</p></div>
<div class="ans a" style="--i:2;position:absolute;left:150px;top:400px;width:530px;background:#f0b670;border-color:#f0b670"><p>ខ្ញុំអាចជួយសរសេរ សង្ខេប និងឲ្យគំនិត។</p></div>
<div class="ans a" style="--i:3;position:absolute;left:80px;top:650px;width:560px"><p>ល្អណាស់! ចាប់ផ្ដើមពីហាងរបស់ខ្ញុំទៅ។</p></div>
</div>
<img src="assets/logo.png" alt="ឡូហ្គោ coHub" style="position:absolute;left:128px;top:110px;width:300px;height:66px;object-fit:contain">
<p class="eb" style="position:absolute;left:128px;top:330px;width:960px;font-size:32px">AI សម្រាប់អ្នកចាប់ផ្ដើម · មេរៀនទី 1</p>
<h1 style="position:absolute;left:128px;top:390px;width:980px">ស្គាល់ AI<br>ហើយបើកគណនីទាំង 3</h1>
<p class="url" style="position:absolute;left:128px;top:680px;width:960px">ChatGPT · Gemini · Claude</p>
</section>
` },
{ id: "goals", group: "ចាប់ផ្ដើម", title: "ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង", html: `
<section data-slide="goals" class="big">
<p class="eb">ថ្ងៃនេះរៀនអ្វី</p>
<h2>ចប់មេរៀន អ្នកនឹងធ្វើបាន 3 យ៉ាង</h2>
<div class="body">
<div class="row"><div class="card a " style="--i:1"><svg class="ic" aria-hidden="true"><use href="#i-key"/></svg><h3>ប្រើ AI ទាំង 3</h3></div><div class="card a " style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>ចាប់ផ្ដើមសួរ AI</h3></div><div class="card a " style="--i:3"><svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg><h3>ដឹងថាអ្វីកុំប្រាប់ AI</h3></div></div>
</div>
</section>
` },
{ id: "what", group: "ស្គាល់ AI", title: "AI ដូចអ្នកជួយការងារម្នាក់ ចង់បានអ្វី សរសេរប្រាប់វា", html: `
<section data-slide="what">
<p class="eb">ស្គាល់ AI</p>
<h2>AI ដូចអ្នកជួយការងារម្នាក់ ចង់បានអ្វី សរសេរប្រាប់វា</h2>
<div class="body">
<div class="row" style="align-items:center"><div style="flex:3;display:flex;flex-direction:column;gap:28px"><div class="say a" style="--i:1;margin-left:120px"><p>សូមសរសេរសារអរគុណអតិថិជន ដែលទើបទិញនំពីហាងខ្ញុំ។</p></div><div class="ans a" style="--i:2;margin-right:80px"><p>អរគុណបងណាស់ ដែលបានគាំទ្រហាងយើងខ្ញុំ! សង្ឃឹមថាបងចូលចិត្តនំថ្ងៃនេះ។ ជួបគ្នាម្ដងទៀតណា!</p></div></div><div style="flex:2;display:flex;flex-direction:column;gap:32px"><h3>វាជួយអ្នកបាន៖</h3><ul style="font-size:32px;line-height:1.9;margin:0;padding-left:40px"><li>សរសេរ និងកែអត្ថបទ</li><li>សង្ខេបអត្ថបទវែង</li><li>បកប្រែភាសា</li><li>ឲ្យគំនិត</li><li>ពន្យល់រឿងពិបាក</li></ul></div></div>
</div>
</section>
` },
{ id: "predict", group: "ស្គាល់ AI", title: "AI ទាយពាក្យបន្ទាប់ ដូច Keyboard ទូរសព្ទ", html: `
<section data-slide="predict">
<p class="eb">ស្គាល់ AI</p>
<h2>AI ទាយពាក្យបន្ទាប់ ដូច Keyboard ទូរសព្ទ</h2>
<div class="body">
<div class="row" style="align-items:center;gap:96px"><div style="flex:1;display:flex;flex-direction:column;gap:36px"><p style="font-size:40px;line-height:1.6">អ្នកវាយ «ខ្ញុំចង់ញ៉ាំ» ទូរសព្ទលោតពាក្យមកឲ្យរើស។</p><p style="font-size:40px;line-height:1.6">AI ក៏ធ្វើអញ្ចឹងដែរ តែវាពូកែជាង វាសរសេរបានមួយទំព័រ។</p><p style="font-size:44px;color:#1a6d67"><b>ស្ដាប់ទៅល្អ មិនប្រាកដថាពិតទេ!</b></p></div><div class="kb" style="width:620px;padding:32px;box-sizing:border-box;border-radius:44px;background:#dfe7e4;border:6px solid #231815;display:flex;flex-direction:column;gap:20px"><div style="padding:28px 28px;border-radius:20px;background:#fffefb"><p style="font-size:36px">ខ្ញុំឃ្លាន ខ្ញុំចង់ញ៉ាំ _____</p></div><div style="display:flex;gap:12px"><div class="a" style="--i:2;flex:1;text-align:center;padding:14px 0;border-radius:12px;background:#1e7a74"><p style="color:#fffefb">បាយ</p></div><div class="a" style="--i:3;flex:1;text-align:center;padding:14px 0;border-radius:12px;background:#fffefb"><p style="color:#231815">គុយទាវ</p></div><div class="a" style="--i:4;flex:1;text-align:center;padding:14px 0;border-radius:12px;background:#fffefb"><p style="color:#231815">នំ</p></div></div><div class="keys"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="keys"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="keys"><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>
</div>
</section>
` },
{ id: "check", group: "ស្គាល់ AI", title: "មុនប្រើចម្លើយ សូមពិនិត្យ 3 យ៉ាងនេះ", html: `
<section data-slide="check" class="dense">
<p class="eb">ស្គាល់ AI</p>
<h2>មុនប្រើចម្លើយ សូមពិនិត្យ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div style="flex:1;display:flex;flex-direction:column;gap:28px;justify-content:center"><div class="say a" style="--i:1"><p>ហាងខ្ញុំបើកម៉ោងប៉ុន្មាន?</p></div><div class="ans bad a" style="--i:2"><p>ហាងរបស់អ្នកបើកពីម៉ោង 8 ព្រឹក ដល់ម៉ោង 9 យប់។</p></div><p class="small red">✗ ខុសហើយ! គ្មានអ្នកណាប្រាប់ AI ពីម៉ោងបើកហាងនេះទេ</p></div><div style="flex:1;display:flex;flex-direction:column;gap:24px"><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>លេខ និងតម្លៃ</h3><p>ត្រូវនឹងបញ្ជីរបស់អ្នកទេ?</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ឈ្មោះ និងថ្ងៃខែ</h3><p>មានពិតមែនទេ?</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>អ្វីដែលសន្យាជាមួយអតិថិជន</h3><p>អ្នកធ្វើបានពិតទេ?</p></div></div></div></div>
</div>
</section>
` },
{ id: "tools", group: "AI ទាំង 3", title: "AI ទាំង 3 ដែលយើងប្រើក្នុងវគ្គនេះ", html: `
<section data-slide="tools" class="tint dense">
<p class="eb">AI ទាំង 3</p>
<h2>AI ទាំង 3 ដែលយើងប្រើក្នុងវគ្គនេះ</h2>
<div class="body">
<table class="a" style="--i:1"><tr><th style="width:22%"></th><th style="width:26%">ChatGPT</th><th style="width:26%">Gemini</th><th style="width:26%">Claude</th></tr>
<tr><td><b>ក្រុមហ៊ុន</b></td><td data-l="ChatGPT">OpenAI</td><td data-l="Gemini">Google</td><td data-l="Claude">Anthropic</td></tr>
<tr><td><b>Website</b></td><td data-l="ChatGPT"><b>chatgpt.com</b></td><td data-l="Gemini"><b>gemini.google.com</b></td><td data-l="Claude"><b>claude.ai</b></td></tr>
<tr><td><b>ត្រូវការ</b></td><td data-l="ChatGPT">អ៊ីមែល ឬ Google</td><td data-l="Gemini">គណនី Google</td><td data-l="Claude">អ៊ីមែល ឬ Google និងអាចត្រូវការលេខទូរសព្ទ</td></tr>
<tr><td><b>អាយុ</b></td><td data-l="ChatGPT">13 ឆ្នាំឡើង ក្រោម 18 ត្រូវសុំឪពុកម្ដាយ</td><td data-l="Gemini">13 ឆ្នាំឡើង ឬតាមប្រទេស</td><td data-l="Claude"><b>18 ឆ្នាំឡើង</b></td></tr></table>
</div>
</section>
` },
{ id: "chatgpt", group: "AI ទាំង 3", title: "បើកគណនី ChatGPT", html: `
<section data-slide="chatgpt" class="dense">
<p class="eb">AI ទាំង 3</p>
<h2>បើកគណនី ChatGPT</h2>
<div class="body">
<p class="url">chatgpt.com</p><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ចុច Sign up</h3><p>ឬប្រើ App ChatGPT ពី App Store ឬ Google Play</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ជ្រើស Google ឬវាយអ៊ីមែល</h3><p>បើប្រើអ៊ីមែល សូមបើកអ៊ីមែលរបស់អ្នក ដើម្បីបញ្ជាក់</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>បំពេញឈ្មោះ និងថ្ងៃខែឆ្នាំកំណើតពិត</h3></div></div><div class="step a" style="--i:4"><p class="n">4</p><div class="t"><h3>សាកសួរ៖ «សួស្ដី! សូមឆ្លើយជាភាសាខ្មែរ»</h3></div></div>
</div>
</section>
` },
{ id: "gemini", group: "AI ទាំង 3", title: "ចូលប្រើ Gemini", html: `
<section data-slide="gemini" class="dense">
<p class="eb">AI ទាំង 3</p>
<h2>ចូលប្រើ Gemini</h2>
<div class="body">
<p class="url">gemini.google.com</p><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ចុច Sign in នៅខាងលើស្ដាំ</h3></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>ជ្រើសគណនី Google របស់អ្នក</h3><p>អ្នកមាន Gmail ហើយ? មិនបាច់បង្កើតគណនីថ្មីទេ</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>សាកសួរ៖ «សួស្ដី! សូមឆ្លើយជាភាសាខ្មែរ»</h3></div></div>
</div>
</section>
` },
{ id: "claude", group: "AI ទាំង 3", title: "បើកគណនី Claude", html: `
<section data-slide="claude" class="dense">
<p class="eb">AI ទាំង 3</p>
<h2>បើកគណនី Claude</h2>
<div class="body">
<p class="url">claude.ai</p><div class="step a" style="--i:1"><p class="n">1</p><div class="t"><h3>ចុច Continue with Google ឬវាយអ៊ីមែល</h3><p>បើប្រើអ៊ីមែល សូមចុច Link ក្នុងអ៊ីមែលពី Claude។ គ្មានពាក្យសម្ងាត់ទេ</p></div></div><div class="step a" style="--i:2"><p class="n">2</p><div class="t"><h3>បញ្ជាក់លេខទូរសព្ទ បើវាសួរ</h3><p>ប្រើលេខទូរសព្ទពិត ដែលទទួល SMS បាន</p></div></div><div class="step a" style="--i:3"><p class="n">3</p><div class="t"><h3>សាកសួរ៖ «សួស្ដី! សូមឆ្លើយជាភាសាខ្មែរ»</h3></div></div>
</div>
</section>
` },
{ id: "screen", group: "AI ទាំង 3", title: "អេក្រង់ទាំង 3 មាន 4 កន្លែងដូចគ្នា", html: `
<section data-slide="screen" class="tint dense">
<p class="eb">AI ទាំង 3</p>
<h2>អេក្រង់ទាំង 3 មាន 4 កន្លែងដូចគ្នា</h2>
<div class="body">
<div class="row" style="gap:56px;align-items:center"><div class="mock a" style="--i:1;position:relative;width:1000px;height:600px;background:#fdfdfb;border:2px solid #dedbd4;border-radius:24px">
<div style="position:absolute;left:0;top:0;width:290px;height:600px;background:#eef3ef;border-radius:22px 0 0 22px;box-sizing:border-box">
<p style="position:absolute;left:28px;top:30px;width:234px;background:#1e7a74;color:#fbfaf7;border-radius:16px;padding:10px 20px;box-sizing:border-box;font-size:28px">+ New chat</p>
<p style="position:absolute;left:28px;top:150px;width:240px;font-size:26px">សារអរគុណអតិថិជន</p><p style="position:absolute;left:28px;top:210px;width:240px;font-size:26px">គំនិតលក់នំ</p><p style="position:absolute;left:28px;top:270px;width:240px;font-size:26px">បកប្រែអ៊ីមែល</p></div>
<p style="position:absolute;left:350px;top:190px;width:600px;text-align:center;font-size:36px;color:#6f6965">តើថ្ងៃនេះ ឲ្យខ្ញុំជួយអ្វី?</p>
<div style="position:absolute;left:340px;top:440px;width:610px;height:110px;background:#fbfaf7;border:3px solid #1e7a74;border-radius:28px;box-sizing:border-box"><p style="position:absolute;left:26px;top:20px;width:50px;font-size:44px;line-height:1.4;color:#1e7a74">+</p><p style="position:absolute;left:90px;top:26px;width:400px;color:#6f6965">សរសេរនៅទីនេះ</p><svg class="ic" style="position:absolute;left:530px;top:30px;width:48px;height:48px;color:#1e7a74" aria-hidden="true"><use href="#i-paperplane"/></svg></div>
<p class="n" style="position:absolute;left:760px;top:360px;background:#d67a34;color:#241b17">1</p><p class="n" style="position:absolute;left:250px;top:16px;background:#d67a34;color:#241b17">2</p><p class="n" style="position:absolute;left:250px;top:180px;background:#d67a34;color:#241b17">3</p><p class="n" style="position:absolute;left:320px;top:360px;background:#d67a34;color:#241b17">4</p></div><div style="flex:1;display:flex;flex-direction:column;gap:20px"><div><h3>1. កន្លែងសរសេរ</h3><p style="font-size:28px">សរសេរសំណួរ ហើយចុចផ្ញើ</p></div><div><h3>2. New chat</h3><p style="font-size:28px">ចាប់ផ្ដើមរឿងថ្មី</p></div><div><h3>3. ឆាតចាស់ៗ</h3><p style="font-size:28px">ត្រឡប់ទៅរឿងចាស់</p></div><div><h3>4. ប៊ូតុង +</h3><p style="font-size:28px">ដាក់រូបភាព ឬឯកសារ</p></div><p class="small">រូបគំរូ៖ ទីតាំងអាចខុសគ្នាបន្តិច។ លើទូរសព្ទ ចុចម៉ឺនុយដើម្បីឃើញលេខ 2 និង 3</p></div></div>
</div>
</section>
` },
{ id: "voice", group: "AI ទាំង 3", title: "ខ្ជិលវាយមែនទេ? និយាយជាមួយ AI ក៏បាន", html: `
<section data-slide="voice">
<p class="eb">AI ទាំង 3</p>
<h2>ខ្ជិលវាយមែនទេ? និយាយជាមួយ AI ក៏បាន</h2>
<div class="body">
<div class="row"><div class="card a" style="--i:1"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg><h3>1. វាយ</h3><p>វាយសួរ រួចអានចម្លើយ ដូចឆាតធម្មតា</p></div><div class="card a" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-mic"/></svg><h3>2. និយាយ វាវាយឲ្យ</h3><p>ចុចរូបមីក្រូ រួចនិយាយ។ វាចេញជាអក្សរ ខុសត្រង់ណា កែសិនទើបផ្ញើ</p></div><div class="card a" style="--i:3"><svg class="ic" aria-hidden="true"><use href="#i-call"/></svg><h3>3. និយាយផ្ទាល់</h3><p>យើងនិយាយ វានិយាយតបភ្លាម ដូចខលរកគ្នា។ កាត់សួរក៏បាន</p></div></div>
</div>
</section>
` },
{ id: "never", group: "សុវត្ថិភាព", title: "4 យ៉ាងនេះ មិនត្រូវដាក់ចូល AI ទេ", html: `
<section data-slide="never">
<p class="eb">ប្រើឲ្យមានសុវត្ថិភាព</p>
<h2>4 យ៉ាងនេះ មិនត្រូវដាក់ចូល AI ទេ</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg><h3>ពាក្យសម្ងាត់ និងលេខកូដ</h3><p>រួមទាំងលេខកូដ OTP ដែលផ្ញើមកតាម SMS</p></div><div class="card a bad" style="--i:2"><svg class="ic" aria-hidden="true"><use href="#i-key"/></svg><h3>ព័ត៌មានធនាគារ</h3><p>លេខកាត លេខ PIN និងរូបថតគណនី</p></div></div><div class="row"><div class="card a bad" style="--i:3"><svg class="ic" aria-hidden="true"><use href="#i-users"/></svg><h3>អត្តសញ្ញាណប័ណ្ណ</h3><p>របស់អ្នក ឬរបស់អតិថិជន រួមទាំងរូបថត</p></div><div class="card a bad" style="--i:4"><svg class="ic" aria-hidden="true"><use href="#i-database"/></svg><h3>ព័ត៌មានអតិថិជន</h3><p>ឈ្មោះពេញ លេខទូរសព្ទ និងអាសយដ្ឋាន</p></div></div>
</div>
</section>
` },
{ id: "mask", group: "សុវត្ថិភាព", title: "លាក់ឈ្មោះ និងលេខអតិថិជនសិន ទើបសួរ", html: `
<section data-slide="mask">
<p class="eb">ប្រើឲ្យមានសុវត្ថិភាព</p>
<h2>លាក់ឈ្មោះ និងលេខអតិថិជនសិន ទើបសួរ</h2>
<div class="body">
<div class="row"><div class="card a bad" style="--i:1"><h3>✗ កុំសួរបែបនេះ</h3><p style="font-size:34px">សរសេរសារទៅ <b>សុខ ដារ៉ា លេខ 012 000 000 ផ្ទះលេខ 00</b> ថាទំនិញមកដល់យឺត 2 ថ្ងៃ។</p></div><div class="card a good" style="--i:2"><h3>✓ សួរបែបនេះវិញ</h3><p style="font-size:34px">សរសេរសារទៅ <b>អតិថិជនម្នាក់</b> ថាទំនិញមកដល់យឺត 2 ថ្ងៃ។ សូមទុកកន្លែង <b>[ឈ្មោះ]</b> ឲ្យខ្ញុំបំពេញ។</p></div></div>
</div>
</section>
` },
{ id: "ex1", group: "សាកធ្វើ", title: "លំហាត់ · សួរដូចគ្នា ប្រៀបធៀប 3 ចម្លើយ · ប្រហែល 15 នាទី", html: `
<section data-slide="ex1">
<p class="eb">សាកធ្វើ</p>
<h2>លំហាត់ · សួរដូចគ្នា ប្រៀបធៀប 3 ចម្លើយ · ប្រហែល 15 នាទី</h2>
<div class="body">
<div class="say a" style="--i:1"><p>ខ្ញុំមានហាងកាហ្វេតូចមួយនៅភ្នំពេញ។ សូមឲ្យគំនិត 5 ដើម្បីឲ្យអតិថិជនមកម្ដងទៀត។ សូមឆ្លើយជាភាសាខ្មែរ ហើយសរសេរឲ្យខ្លី។</p></div><div class="row"><div class="card a " style="--i:2"><p class="n">1</p><h3>យល់សំណួរ</h3><p>ឆ្លើយចំអ្វីដែលអ្នកសួរទេ?</p></div><div class="card a " style="--i:3"><p class="n">2</p><h3>ភាសាខ្មែរ</h3><p>អានទៅរលូនទេ?</p></div><div class="card a " style="--i:4"><p class="n">3</p><h3>យកទៅប្រើបាន</h3><p>ហាងតូចធ្វើបានពិតទេ?</p></div></div>
</div>
</section>
` },
{ id: "home", group: "មុនចប់", title: "កិច្ចការផ្ទះ 3 ថ្ងៃ៖ ធ្វើរឿងតូច 1 ក្នុង 1 ថ្ងៃ", html: `
<section data-slide="home">
<p class="eb">មុនចប់</p>
<h2>កិច្ចការផ្ទះ 3 ថ្ងៃ៖ ធ្វើរឿងតូច 1 ក្នុង 1 ថ្ងៃ</h2>
<div class="body">
<div class="row"><div class="card a " style="--i:1"><p class="n">1</p><h3>សារ 1</h3><p>ឲ្យ AI សរសេរសារតបអតិថិជន ឬមិត្តរួមការងារ</p></div><div class="card a " style="--i:2"><p class="n">2</p><h3>គំនិត 3</h3><p>សុំគំនិត 3 សម្រាប់បញ្ហាតូចមួយក្នុងការងារ</p></div><div class="card a " style="--i:3"><p class="n">3</p><h3>ពន្យល់ 1</h3><p>ឲ្យ AI ពន្យល់រឿងមួយ ដែលអ្នកចង់យល់</p></div></div>
</div>
</section>
` },
{ id: "recap", group: "មុនចប់", title: "មុនចាកចេញ សូមឆ្លើយ 3 យ៉ាងនេះ", html: `
<section data-slide="recap" class="stmt big">
<p class="eb">មុនចប់</p>
<h2>មុនចាកចេញ សូមឆ្លើយ 3 យ៉ាងនេះ</h2>
<div class="body">
<div class="row"><div class="card a " style="--i:1"><svg class="ic yes" aria-hidden="true"><use href="#i-check"/></svg><h3>ខ្ញុំចូលបានទាំង 3</h3></div><div class="card a " style="--i:2"><svg class="ic yes" aria-hidden="true"><use href="#i-check"/></svg><h3>ខ្ញុំសួរបានដោយខ្លួនឯង</h3></div><div class="card a " style="--i:3"><svg class="ic yes" aria-hidden="true"><use href="#i-check"/></svg><h3>ខ្ញុំចាំ 4 យ៉ាង</h3></div></div>
</div>
</section>
` },
];
