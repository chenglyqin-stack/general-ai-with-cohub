// Step-by-step guides: a list to choose from, and one page per guide with a drawn screen for each step.
const guideList = () => COHUB.guides.flatMap((g, i) => g.items.map(item => ({ ...item, tone: i % 6, fix: [...(item.fix || []), ...(g.fix ? [g.fix] : [])] })));
const guideCard = g => `<a class="guide c${g.tone}" href="#how-${g.id}"><svg aria-hidden="true"><use href="#i-${g.icon}"/></svg><span><strong>${g.title}</strong><small>${g.steps ? g.steps.length + " ជំហាន" : "មើលមុនប្រើ"}</small></span></a>`;

const FILES = {
  img: `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#fbe9d2"/><circle cx="128" cy="24" r="12" fill="#f0b670"/><rect y="70" width="160" height="30" fill="#c98f5a"/><rect x="48" y="44" width="64" height="32" rx="10" fill="#fff"/><path d="M62 60h36" stroke="#1e7a74" stroke-width="4" stroke-linecap="round"/></svg>`,
  vid: `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#115550"/><circle cx="36" cy="30" r="8" fill="#fff" opacity=".35"/><circle cx="122" cy="22" r="5" fill="#fff" opacity=".35"/><rect x="48" y="58" width="64" height="26" rx="9" fill="#fbe9d2"/><circle cx="80" cy="46" r="20" fill="#f0b670"/><path d="m74 36 16 10-16 10z" fill="#241b17"/></svg>`,
  xls: `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#fff"/><rect width="160" height="22" fill="#1b7a43"/><path d="M0 42h160M0 62h160M0 82h160M52 0v100M106 0v100" stroke="#b9d9c5" stroke-width="2"/><path d="M12 11h26M64 11h26M118 11h26" stroke="#fff" stroke-width="4"/><path d="M10 32h30M62 32h20M116 32h24M10 52h24M62 52h28M116 52h18M10 72h30M62 72h18M116 72h26" stroke="#645d58" stroke-width="4"/></svg>`,
  doc: `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#e1edfb"/><rect x="48" y="8" width="64" height="86" rx="5" fill="#fff"/><path d="M58 24h30" stroke="#1f5fa8" stroke-width="6"/><path d="M58 40h44M58 52h44M58 64h36M58 76h42" stroke="#aab7c6" stroke-width="4"/></svg>`,
  deck: `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#efe5f9"/><rect x="14" y="14" width="86" height="58" rx="5" fill="#fff"/><path d="M24 30h40" stroke="#6d3f9c" stroke-width="6"/><path d="M24 44h60M24 56h48" stroke="#b9a7cb" stroke-width="4"/><rect x="112" y="14" width="34" height="24" rx="4" fill="#fff"/><rect x="112" y="46" width="34" height="24" rx="4" fill="#fff"/></svg>`,
  app: `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#dff1ec"/><rect x="50" y="6" width="60" height="90" rx="9" fill="#fff"/><path d="M60 22h40M60 38h40" stroke="#d9d5cc" stroke-width="9" stroke-linecap="round"/><rect x="58" y="52" width="44" height="15" rx="6" fill="#1e7a74"/><path d="M68 82h24" stroke="#1b7a43" stroke-width="7" stroke-linecap="round"/></svg>`,
};

function guideScreen(s) {
  const tag = (label, base = "") => label[0] === "*" ? `<i class="${base} hot">${label.slice(1)}</i>` : `<i class="${base}">${label}</i>`;
  const each = (list, base) => (list || []).map(x => tag(x, base)).join("");
  const me = s.me ? `<p class="me">${s.me}</p>` : "", ai = s.ai ? `<p class="ai">${s.ai}</p>` : "";
  const top = s.u ? `<div class="s-url">${tag(s.u)}${s.top ? tag(s.top, "s-b") : ""}</div>` : "";
  const box = s.box === undefined ? "" : `<div class="s-box${s.hotbox ? " hot" : ""}"><i class="${s.add ? "hot" : ""}">+</i><span>${s.box}</span>${s.pill ? `<i class="s-pill">${s.pill}</i>` : ""}${s.mic ? `<i class="hot"><svg><use href="#i-call"/></svg></i>` : ""}<i class="go${s.send ? " hot" : ""}"><svg><use href="#i-paperplane"/></svg></i></div>`;
  return `<div class="screen" aria-hidden="true">${top}<div class="s-in">${s.side ? `<div class="s-side">${each(s.side)}</div>` : ""}<div class="s-main">
    ${s.h ? `<b>${s.h}</b>` : ""}${(s.form || []).map(([l, v]) => `<p class="s-f"><small>${l}</small>${v}</p>`).join("")}
    ${s.flip ? ai + me : me + ai}${s.talk ? `<div class="s-talk"><svg><use href="#i-call"/></svg></div>` : ""}
    ${s.file ? `<div class="s-file">${FILES[s.file]}</div>` : ""}${s.frame ? `<div class="s-frame">${s.frame}</div>` : ""}
    ${s.btn ? `<div class="s-btns">${each(s.btn, "s-b")}</div>` : ""}${s.under ? `<div class="s-btns row">${each(s.under, "s-b")}</div>` : ""}
    ${s.menu ? `<div class="s-menu">${each(s.menu)}</div>` : ""}${box}</div></div></div>`;
}

const stepList = g => `<ol class="steps">${g.steps.map((s, i) => `<li><div class="s-t"><b class="num">${i + 1}</b><div><h2>${s.t}</h2>${s.d ? `<p>${s.d}</p>` : ""}${s.copy ? `<blockquote>${s.copy}</blockquote><button class="cp" data-i="${i}">ចម្លង</button>` : ""}</div></div>${guideScreen(s.s)}</li>`).join("")}</ol>`;
const neverList = g => `<div class="never">${g.never.map(([t, d]) => `<p class="no"><b>✗ ${t}</b>${d}</p>`).join("")}<p class="yes"><b>✓ ${g.instead[0]}</b>${g.instead[1]}</p></div>`;

function guidesView(view, id) {
  const g = guideList().find(x => x.id === id);
  if (!g) {
    view.innerHTML = `<div class="hd"><div class="w wide"><h1>ចង់ធ្វើអ្វី?</h1><p>រើស 1 ហើយធ្វើតាមរូបម្ដងមួយជំហាន។</p></div></div>
      <div class="w wide hows">${COHUB.guides.map((group, i) => `<section class="c${i % 6}"><h2>${group.group}</h2><div class="guides">${group.items.map(item => guideCard({ ...item, tone: i % 6 })).join("")}</div></section>`).join("")}</div>`;
    return;
  }
  const help = g.help && guideList().find(x => x.id === g.help);
  view.innerHTML = `<div class="how c${g.tone}"><div class="w wide">
      <p class="back"><a href="#how">‹ មើលទាំងអស់</a></p>
      <h1>${g.title}</h1>${g.note ? `<p class="m">${g.note}</p>` : ""}
      ${g.url || help ? `<p class="acts">${g.url ? `<a class="btn" href="${g.url}" target="_blank" rel="noopener">បើក ${g.url.replace(/^https:\/\/|\/.*$/g, "").replace("labs.google", "Google Flow")}</a>` : ""}${help ? `<a class="btn sun" href="#how-${help.id}">មិនចេះសរសេរ Prompt?</a>` : ""}</p>` : ""}
      ${g.steps ? stepList(g) : neverList(g)}
      ${g.fix.length ? `<details class="fix"><summary>មានបញ្ហា?</summary>${g.fix.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("")}</details>` : ""}
      <p class="after">${g.lessons.map(n => `<a class="btn" href="#slides-${n}">មើលស្លាយមេរៀនទី ${n}</a>`).join("")}</p>
    </div></div>`;
  view.onclick = async e => {
    const b = e.target.closest(".cp"); if (!b) return;
    const quote = b.previousElementSibling;
    try { await navigator.clipboard.writeText(g.steps[b.dataset.i].copy); b.textContent = "ចម្លងហើយ ✓"; }
    catch { getSelection().selectAllChildren(quote); b.textContent = "ចុចឲ្យជាប់លើអក្សរ រួច Copy"; }
    setTimeout(() => { b.textContent = "ចម្លង"; }, 2500);
  };
  return () => { view.onclick = null; };
}
