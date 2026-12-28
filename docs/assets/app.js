// Routes: #home, #slides-N, #practice-N, #library
{
  const view = document.getElementById("view");
  let leave;

  function lessonPicker(kind, n) {
    if (COHUB.lessons.length < 2) return "";
    return `<div class="w wide pickl"><label>មេរៀន <select id="lesson">${COHUB.lessons.map(l => `<option value="#${kind}-${l.n}"${l.n === n ? " selected" : ""}>${l.n}. ${l.title}</option>`).join("")}</select></label></div>`;
  }

  function homeView() {
    const words = COHUB.words.flatMap(g => g.items), day = Math.floor(Date.now() / 864e5);
    const pool = words.filter(w => w[4].length), word = pool[day % pool.length];
    view.innerHTML = `<div class="hero"><div class="w wide"><div>
        <h1>រៀនប្រើ AI<br>ពីមិនចេះដល់ចេះ</h1>
        <p>មើលស្លាយសិន រួចធ្វើលំហាត់។ ជួបពាក្យណាមិនយល់ ចូលមើលក្នុងពាក្យ AI។</p>
        <a class="btn sun" href="#slides-${COHUB.lessons[0].n}">ចូលរៀនមេរៀនទី ${COHUB.lessons[0].n}</a></div>
        <div class="talk" aria-hidden="true"><p>Prompt ហ្នឹងជាអី?</p><p>គឺអ្វីដែលបងសរសេរមកខ្ញុំហ្នឹងឯង។</p><p>អូ! អញ្ចឹងខ្ញុំទើបសរសេរមួយហើយតើ។</p></div></div></div>
      ${COHUB.lessons.map(l => {
        const D = practiceDone(l), c = D.filter(Boolean).length, at = Math.min(store.get("slide-" + l.n, 0), l.slides.length - 1);
        return `<section class="w wide les"><h2>មេរៀនទី ${l.n}៖ ${l.title}</h2><div class="two">
          <a class="door" href="#slides-${l.n}"><div class="stage" data-thumb="1"><div class="deck" inert>${l.slides[at].html}</div></div>
            <h3>${at ? "មើលស្លាយតទៀត" : "មើលស្លាយ"}</h3><p>${at ? `មើលដល់ស្លាយទី ${at + 1} ហើយ (មាន ${l.slides.length})` : `${l.slides.length} ស្លាយ`}</p></a>
          <a class="door" href="#practice-${l.n}"><ol class="steps">${l.practice.sections.map((s, i) => `<li${D[i] ? ' class="ok"' : ""}>${s.title}</li>`).join("")}</ol>
            <h3>${c ? "ធ្វើលំហាត់តទៀត" : "ធ្វើលំហាត់"}</h3><p>ធ្វើបាន ${c} ហើយ (មាន ${D.length} ផ្នែក)</p></a></div></section>`;
      }).join("")}
      <div class="lib"><div class="w wide"><div><h2>ពាក្យ AI ដែលជួបញឹកញាប់</h2><p>មាន ${words.length} ពាក្យ ពន្យល់ងាយៗជាភាសាខ្មែរ។</p><a class="btn" href="#library">ចូលមើលពាក្យ</a></div>${wordCard(word, COHUB.words.findIndex(g => g.items.includes(word)) % 6)}</div></div>`;
    const stages = view.querySelectorAll(".stage"), watch = new ResizeObserver(() => stages.forEach(fitSlide));
    stages.forEach(s => { fitSlide(s); watch.observe(s.parentElement); });
    return () => watch.disconnect();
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
