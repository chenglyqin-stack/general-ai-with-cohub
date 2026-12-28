// Routes: #home, #slides-N, #practice-N, #library
{
  const view = document.getElementById("view");
  let leave;

  function lessonPicker(kind, n) {
    if (COHUB.lessons.length < 2) return "";
    return `<div class="w wide pickl"><label>មេរៀន <select id="lesson">${COHUB.lessons.map(l => `<option value="#${kind}-${l.n}"${l.n === n ? " selected" : ""}>${l.n}. ${l.title}</option>`).join("")}</select></label></div>`;
  }

  const door = (tone, href, icon, title, text) => `<a class="door c${tone}" href="${href}"><svg aria-hidden="true"><use href="#i-${icon}"/></svg><h3>${title}</h3><p>${text}</p></a>`;

  function homeView() {
    const count = COHUB.words.reduce((n, g) => n + g.items.length, 0);
    const library = door(2, "#library", "search", "ពាក្យ AI", `${count} ពាក្យ`);
    const doors = l => {
      const parts = practiceDone(l), c = parts.filter(Boolean).length, at = Math.min(store.get("slide-" + l.n, 0), l.slides.length - 1);
      return door(0, `#slides-${l.n}`, "lightbulb", "មើលស្លាយ", at ? `មើលដល់ទី ${at + 1}/${l.slides.length}` : `${l.slides.length} ស្លាយ`)
        + door(1, `#practice-${l.n}`, "check", "ធ្វើលំហាត់", c ? `ធ្វើបាន ${c}/${parts.length}` : `${parts.length} ផ្នែក`);
    };
    const one = COHUB.lessons.length === 1;
    view.innerHTML = `<div class="hero"><div class="w wide"><h1>រៀនប្រើ AI ពីមិនចេះដល់ចេះ</h1></div></div>
      ${COHUB.lessons.map(l => `<section class="w wide les"><h2>មេរៀនទី ${l.n}៖ ${l.title}</h2><div class="doors">${doors(l)}${one ? library : ""}</div></section>`).join("")}
      ${one ? "" : `<section class="w wide les"><div class="doors">${library}</div></section>`}`;
  }

  function route() {
    const [, kind, n] = location.hash.match(/^#(slides|practice|library)(?:-(\d+))?$/) || [, "home"];
    const lesson = COHUB.lesson(+n) || COHUB.lessons[0];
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
      if (a.dataset.tab !== "library") a.href = `#${a.dataset.tab}-${lesson.n}`;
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
