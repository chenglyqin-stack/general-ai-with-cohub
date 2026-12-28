// Routes: #home, #slides-N, #how, #how-ID, #library
{
  const view = document.getElementById("view");
  let leave;

  const lessonPicker = n => `<div class="w wide pickl"><label class="sr" for="lesson">រើសមេរៀន</label><select id="lesson">${COHUB.lessons.map(l => `<option value="#slides-${l.n}"${l.n === n ? " selected" : ""}>មេរៀនទី ${l.n}៖ ${l.title}</option>`).join("")}</select></div>`;

  const door = (tone, href, icon, title, text) => `<a class="door c${tone}" href="${href}"><svg aria-hidden="true"><use href="#i-${icon}"/></svg><h3>${title}</h3><p>${text}</p></a>`;

  function lessonCard(l) {
    const at = Math.min(store.get("slide-" + l.n, 0), l.slides.length - 1);
    const text = at === l.slides.length - 1 ? "✓ មើលចប់ហើយ" : at ? `មើលដល់ទី ${at + 1}/${l.slides.length}` : `${l.slides.length} ស្លាយ`;
    return `<a class="lesson" href="#slides-${l.n}"><b>${l.n}</b><span><strong>${l.title}</strong><small>${text}</small></span></a>`;
  }

  function homeView() {
    const count = COHUB.words.reduce((n, g) => n + g.items.length, 0);
    view.innerHTML = `<div class="hero"><div class="w wide"><h1>រៀនប្រើ AI ពីមិនចេះដល់ចេះ</h1></div></div>
      <section class="w wide les"><h2>${COHUB.lessons.length} មេរៀន</h2><div class="lessons">${COHUB.lessons.map(lessonCard).join("")}</div></section>
      <section class="w wide les"><div class="doors">${door(1, "#how", "check", "ធ្វើតាមជំហាន", `${guideList().length} យ៉ាង មានរូបគ្រប់ជំហាន`)}${door(2, "#library", "search", "ពាក្យ AI", `${count} ពាក្យ`)}</div></section>`;
  }

  function route() {
    const [, kind, n] = location.hash.match(/^#(slides|how|library)(?:-([\w-]+))?$/) || [, "home"];
    // The slides tab returns to the lesson read last.
    const lesson = COHUB.lesson(+n) || COHUB.lesson(store.get("lesson", 1)) || COHUB.lessons[0];
    leave?.();
    view.textContent = "";
    if (kind === "slides") {
      store.set("lesson", lesson.n);
      view.innerHTML = lessonPicker(lesson.n) + "<div></div>";
      const pick = view.querySelector("#lesson");
      pick.onchange = () => { location.hash = pick.value; };
      leave = slidesView(view.lastElementChild, lesson);
    } else leave = kind === "library" ? libraryView(view) : kind === "how" ? guidesView(view, n) : homeView();
    document.querySelectorAll("#tabs a").forEach(a => {
      if (a.dataset.tab === "slides") a.href = "#slides-" + lesson.n;
      if (a.dataset.tab === kind) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();
}

// Browsers may keep an old copy for a while. On opening or coming back to the page,
// ask the server which version is live and reload once if this one is older.
{
  const mine = document.querySelector('meta[name="version"]')?.content;
  async function refresh() {
    if (!mine || document.hidden || Date.now() - (sessionStorage.checked || 0) < 6e4) return;
    sessionStorage.checked = Date.now();
    const live = await fetch("version.txt", { cache: "no-store" }).then(r => r.ok ? r.text() : mine);
    if (live.trim() === mine) return;
    await fetch(location.pathname, { cache: "reload" });
    location.reload();
  }
  const check = () => refresh().catch(() => {});
  check();
  document.addEventListener("visibilitychange", check);
}
