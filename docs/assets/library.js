// Library: searchable list of AI words.
const wordCard = ([en, km, meaning, example], tone = 0) => `<article class="word c${tone}"><h3 lang="en">${en}</h3><p class="km">${km}</p><p>${meaning}</p><p class="ex">${example}</p></article>`;
const plain = s => s.toLowerCase().replace(/[\s\u200b]+/g, "");

function libraryView(view) {
  const count = COHUB.words.reduce((n, g) => n + g.items.length, 0);
  const lessons = COHUB.lessons.filter(l => COHUB.words.some(g => g.items.some(w => w[4].includes(l.n))));
  const filters = [["all", "ទាំងអស់"], ...lessons.map(l => ["l" + l.n, "មេរៀនទី " + l.n]), ...COHUB.words.map((g, i) => ["g" + i, g.group])];
  let on = "all";
  view.innerHTML = `<div class="hd"><div class="w wide"><h1>ពាក្យ AI នេះមានន័យថាម៉េច?</h1><p>មាន ${count} ពាក្យ ពន្យល់ងាយៗ ហើយមានឧទាហរណ៍ឲ្យមើល។</p>
      <label class="find"><span class="sr">រកពាក្យ</span><svg aria-hidden="true"><use href="#i-search"/></svg><input id="find" type="search" placeholder="ឧ. Prompt ឬ ពាក្យសម្ងាត់" autocomplete="off"></label></div></div>
    <nav class="sec" aria-label="ប្រភេទពាក្យ"><div class="w wide">${filters.map(([k, t]) => `<button class="${k[0] === "g" ? "c" + k.slice(1) % 6 : ""}" data-f="${k}" aria-pressed="${k === on}">${t}</button>`).join("")}</div></nav>
    <div class="w wide words" id="words"></div>`;
  const find = view.querySelector("#find"), out = view.querySelector("#words");

  function paint() {
    const q = plain(find.value);
    const hits = COHUB.words.map((g, i) => [g.group, i, g.items.filter(w =>
      (on === "all" || on === "g" + i || (on[0] === "l" && w[4].includes(+on.slice(1)))) &&
      (!q || plain(w[0] + " " + w[1]).includes(q) || (q.length > 2 && plain(w[2]).includes(q))))]).filter(h => h[2].length);
    out.innerHTML = hits.map(([g, i, items]) => `<section class="c${i % 6}"><h2>${g}</h2><div class="grid">${items.map(w => wordCard(w, i % 6)).join("")}</div></section>`).join("")
      || `<div class="none"><p>រកពាក្យនេះមិនឃើញទេ។ សាកវាយតែពីរបីអក្សរ ឬចុចមើលក្រុមផ្សេង។</p><button id="clear">មើលពាក្យទាំងអស់</button></div>`;
  }
  const choose = f => { on = f; view.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f)); paint(); };
  view.oninput = paint;
  view.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.f) choose(b.dataset.f);
    if (b.id === "clear") { find.value = ""; choose("all"); }
  };
  paint();
  return () => { view.oninput = view.onclick = null; };
}
