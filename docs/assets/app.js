// Routes: #home, #slides-N, #practice-N, #library
{
  const view = document.getElementById("view");
  let leave;

  function lessonPicker(kind, n) {
    const list = COHUB.lessons.filter(l => l[kind]);
    if (list.length < 2) return "";
    return `<div class="w wide pickl"><label class="sr" for="lesson">រើសមេរៀន</label><select id="lesson">${list.map(l => `<option value="#${kind}-${l.n}"${l.n === n ? " selected" : ""}>មេរៀនទី ${l.n}៖ ${l.title}</option>`).join("")}</select></div>`;
  }

  const door = (tone, href, icon, title, text) => `<a class="door c${tone}" href="${href}"><svg aria-hidden="true"><use href="#i-${icon}"/></svg><h3>${title}</h3><p>${text}</p></a>`;

  function lessonCard(l) {
    const seen = store.get("slide-" + l.n, 0) >= l.slides.length - 1;
    const link = (kind, text, done) => `<a class="pill ${kind}" href="#${kind}-${l.n}" aria-label="${text} មេរៀនទី ${l.n}">${done ? "✓ " : ""}${text}</a>`;
    return `<article class="lesson"><b>${l.n}</b><h3>${l.title}</h3><div>${link("slides", "ស្លាយ", seen)}${l.practice ? link("practice", "លំហាត់", practiceDone(l).every(Boolean)) : ""}</div></article>`;
  }

  function homeView() {
    const count = COHUB.words.reduce((n, g) => n + g.items.length, 0);
    view.innerHTML = `<div class="hero"><div class="w wide"><h1>រៀនប្រើ AI ពីមិនចេះដល់ចេះ</h1></div></div>
      <section class="w wide les"><h2>${COHUB.lessons.length} មេរៀន</h2><div class="lessons">${COHUB.lessons.map(lessonCard).join("")}</div></section>
      <section class="w wide les">${door(2, "#library", "search", "ពាក្យ AI", `${count} ពាក្យ`)}</section>`;
  }

  function route() {
    const [, kind, n] = location.hash.match(/^#(slides|practice|library)(?:-(\d+))?$/) || [, "home"];
    // The tabs return to the lesson read last. A lesson without exercises falls back to the first that has them.
    const pickFor = (kind, n) => [COHUB.lesson(n), COHUB.lesson(store.get("lesson", 1)), ...COHUB.lessons].find(l => l?.[kind]);
    const lesson = pickFor(kind === "practice" ? "practice" : "slides", +n);
    if (kind === "slides" || kind === "practice") store.set("lesson", lesson.n);
    leave?.();
    let body = view;
    view.textContent = "";
    if (kind === "slides" || kind === "practice") {
      view.innerHTML = lessonPicker(kind, lesson.n) + "<div></div>";
      const pick = view.querySelector("#lesson");
      if (pick) pick.onchange = () => { location.hash = pick.value; };
      body = view.lastElementChild;
    }
    leave = { home: homeView, slides: () => slidesView(body, lesson), practice: () => practiceView(body, lesson), library: () => libraryView(view) }[kind]();
    document.querySelectorAll("#tabs a").forEach(a => {
      if (a.dataset.tab !== "library") a.href = `#${a.dataset.tab}-${pickFor(a.dataset.tab, lesson.n).n}`;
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
