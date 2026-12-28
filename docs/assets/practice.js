// Practice: draws the blocks in content/lesson-N/practice.js and saves the answers in this browser.
const isSet = v => v !== undefined && v !== "" && v !== false;
const requiredKeys = b =>
  b.type === "ticks" ? b.items.map(i => i[0]) :
  b.type === "choice" ? [b.key] :
  b.type === "quiz" ? b.items.map((_, i) => b.key + i) :
  b.type === "score" ? b.criteria.flatMap((_, i) => b.of.map((_, j) => b.key + i + j)) : [];
const practiceDone = (lesson, S = store.get("practice-" + lesson.n, {})) =>
  lesson.practice.sections.map(s => s.blocks.flatMap(requiredKeys).every(k => isSet(S[k])));

function practiceView(view, lesson) {
  const { sections } = lesson.practice, saveKey = "practice-" + lesson.n;
  const blocks = sections.flatMap(s => s.blocks);
  let S = store.get(saveKey, {});
  const pick = (key, v, text) => `<button data-k="${key}" data-v="${v}" aria-pressed="false">${text}</button>`;
  const promptText = b => b.uses ? b.text.replace(`{${b.uses}}`, () => (S[b.uses] || "").trim() || b.fallback) : b.text;
  const total = (b, j) => b.criteria.reduce((a, _, i) => a + (S[b.key + i + j] || 0), 0);
  const right = b => b.items.filter((q, i) => S[b.key + i] === q[2]).length;

  const draw = {
    html: b => b.html,
    ticks: b => b.items.map(([k, h]) => `<label class="tick"><input type="checkbox" id="${k}"><span>${h}</span></label>`).join(""),
    links: b => `<div class="gos">${b.items.map(([n, u]) => `<a target="_blank" rel="noopener" href="${u}">${n}</a>`).join("")}</div>`,
    prompt: (b, i) => `<div class="ask" id="ask${i}"></div>${b.copy ? `<button class="cp" data-copy="${i}">${b.copy}</button>` : ""}`,
    input: b => `<label class="f" for="${b.key}">${b.label}</label><input class="x" id="${b.key}" maxlength="40" placeholder="${b.placeholder}" autocomplete="off">`,
    text: b => `<label class="f" for="${b.key}">${b.label}</label><textarea id="${b.key}"></textarea>`,
    choice: b => `<div class="set"><h3>${b.title}</h3>${b.help ? `<p>${b.help}</p>` : ""}<div class="seg" role="group" aria-label="${b.title}">${b.options.map((o, i) => pick(b.key, i + 1, o)).join("")}</div></div>`,
    score: (b, n) => b.criteria.map((c, i) => `<h3>${c}</h3>` + b.of.map((t, j) => `<div class="sc" role="group" aria-label="${t}៖ ${c}"><span>${t}</span>${[1, 2, 3, 4, 5].map(v => pick(b.key + i + j, v, v)).join("")}</div>`).join("")).join("") + `<div class="tot" id="tot${n}" aria-live="polite"></div>`,
    quiz: (b, n) => b.items.map((q, i) => `<div class="q" id="${b.key}-${i}"><p>${i + 1}. ${q[0]}</p>${q[1].map((o, j) => `<button data-k="${b.key + i}" data-v="${j}">${o}</button>`).join("")}<div class="e" aria-live="polite"></div></div>`).join("") + `<div class="qs" id="qs${n}" aria-live="polite" hidden></div>`,
  };

  view.innerHTML = `<div class="hd"><div class="w"><h1>លំហាត់មេរៀនទី ${lesson.n}</h1>
      <div class="bar"><i id="pb"></i></div><div id="pt" aria-live="polite"></div></div></div>
    <nav class="sec" aria-label="ផ្នែក"><div class="w">${sections.map(s => `<button data-to="${s.id}">${s.nav}</button>`).join("")}</div></nav>
    <div class="w prac">${sections.map((s, i) => `<section id="sec-${s.id}" class="c${i % 5}"><h2>${s.title}</h2>${s.meta ? `<p class="m">${s.meta}</p>` : ""}${s.blocks.map(b => draw[b.type](b, blocks.indexOf(b))).join("")}</section>`).join("")}</div>
    <div class="end"><div class="w"><h2 id="fin"></h2><p>ចម្លើយទុកតែក្នុងទូរសព្ទ ឬកុំព្យូទ័រនេះទេ។</p>
      <div class="b"><button id="sum" class="cp">Copy លទ្ធផលរបស់ខ្ញុំ</button>${COHUB.lesson(lesson.n + 1) ? `<a class="btn cl" href="#slides-${lesson.n + 1}">ទៅមេរៀនទី ${lesson.n + 1}</a>` : ""}${lesson.worksheet ? `<a class="btn cl" href="${lesson.worksheet}" target="_blank" rel="noopener">បើកក្រដាសលំហាត់ PDF</a>` : ""}<button id="rs" class="cl">លុបចោល ធ្វើសាជាថ្មី</button><button id="rs2" hidden>លុបទាំងអស់មែនទេ? ចុចម្ដងទៀត</button></div></div></div>`;
  const $ = id => view.querySelector("#" + id);

  function paint() {
    view.querySelectorAll("button[aria-pressed]").forEach(b => b.setAttribute("aria-pressed", S[b.dataset.k] === +b.dataset.v));
    blocks.forEach((b, n) => {
      if (b.type === "prompt") $("ask" + n).textContent = promptText(b);
      if (b.type === "score") $("tot" + n).innerHTML = b.of.map((t, j) => `<div><b>${total(b, j)}/${b.criteria.length * 5}</b><span>${t}</span></div>`).join("");
      if (b.type !== "quiz") return;
      b.items.forEach((q, i) => {
        const a = S[b.key + i], on = a !== undefined, box = $(b.key + "-" + i), e = box.querySelector(".e");
        box.querySelectorAll("button").forEach((o, j) => { o.disabled = on; o.className = !on ? "" : j === q[2] ? "r" : j === a ? "n" : ""; });
        e.classList.toggle("no", on && a !== q[2]);
        e.innerHTML = on ? `<b>${a === q[2] ? "✓ ត្រូវហើយ!" : "✗ នៅខុសបន្តិច។"}</b> ${q[3]}` : "";
      });
      const all = requiredKeys(b).every(k => isSet(S[k])), qs = $("qs" + n), r = right(b), of = b.items.length;
      qs.hidden = !all;
      qs.innerHTML = all ? `<strong>${r}/${of}</strong><span>${r === of ? "ពូកែណាស់ ត្រូវទាំងអស់!" : "ខុសត្រង់ណា អានត្រង់នោះម្ដងទៀត។"}</span><button data-again="${n}">ឆ្លើយម្ដងទៀត</button>` : "";
    });
    const D = practiceDone(lesson, S), c = D.filter(Boolean).length;
    view.querySelectorAll(".sec button").forEach((b, i) => b.classList.toggle("ok", D[i]));
    $("pb").style.width = c / D.length * 100 + "%";
    $("pt").textContent = `ធ្វើបាន ${c}/${D.length}`;
    $("fin").textContent = c === D.length ? `ពូកែណាស់! លំហាត់មេរៀនទី ${lesson.n} ចប់ហើយ` : "មិនបាច់ប្រញាប់ទេ ធ្វើបន្តិចម្ដងៗក៏បាន";
  }
  const save = () => { store.set(saveKey, S); paint(); };
  const fill = () => view.querySelectorAll("input,textarea").forEach(e => { if (e.type === "checkbox") e.checked = !!S[e.id]; else e.value = S[e.id] || ""; });

  async function copy(b, text) {
    const label = b.dataset.label ??= b.textContent;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const a = document.createElement("textarea");
      a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select();
      try { ok = document.execCommand("copy"); } catch {}
      a.remove();
    }
    b.textContent = ok ? "✓ Copy ហើយ" : "Copy មិនបាន។ ចុចសង្កត់លើអក្សរវិញ";
    clearTimeout(b.timer); b.timer = setTimeout(() => b.textContent = label, 2200);
  }
  const report = () => [
    `មេរៀនទី ${lesson.n} លទ្ធផលរបស់ខ្ញុំ`,
    `ធ្វើបាន៖ ${practiceDone(lesson, S).filter(Boolean).length}/${sections.length} ផ្នែក`,
    ...blocks.map(b =>
      b.type === "quiz" ? `សំណួរ៖ ត្រូវ ${right(b)}/${b.items.length}` :
      b.type === "score" ? `${b.report}៖ ` + b.of.map((t, j) => `${t} ${total(b, j)}/${b.criteria.length * 5}`).join(", ") :
      b.type === "text" && S[b.key] ? `${b.report || b.label}៖ ${S[b.key]}` : ""),
  ].filter(Boolean).join("\n");

  view.oninput = e => { S[e.target.id] = e.target.type === "checkbox" ? e.target.checked : e.target.value; save(); };
  view.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.to) $("sec-" + d.to).scrollIntoView();
    else if (d.copy) copy(b, promptText(blocks[d.copy]));
    else if (d.k) { S[d.k] = +d.v; save(); }
    else if (d.again) { requiredKeys(blocks[d.again]).forEach(k => delete S[k]); save(); view.querySelector(".q").parentElement.scrollIntoView(); }
    else if (b.id === "sum") copy(b, report());
    else if (b.id === "rs") { $("rs2").hidden = false; $("rs2").focus(); setTimeout(() => { const r = $("rs2"); if (r) r.hidden = true; }, 6000); }
    else if (b.id === "rs2") { S = {}; b.hidden = true; fill(); save(); scrollTo(0, 0); }
  };
  fill(); paint();
  return () => { view.oninput = view.onclick = null; };
}
