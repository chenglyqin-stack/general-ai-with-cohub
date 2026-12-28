// Slides: a scaled 16:9 stage on wide screens, a readable stacked page on phones.
const SLIDE_WIDE = 760;

function fitSlide(stage) {
  const deck = stage.firstElementChild, width = stage.clientWidth;
  const full = document.fullscreenElement?.contains(stage);
  const read = !full && width < SLIDE_WIDE;
  deck.classList.toggle("read", read);
  if (read) {
    stage.style.height = deck.style.transform = "";
    const mock = deck.querySelector(".mock");
    if (mock) mock.parentElement.style.setProperty("--k", mock.parentElement.clientWidth / 1000);
    return;
  }
  const room = full ? stage.parentElement.clientHeight - stage.parentElement.querySelector(".bar-s").offsetHeight : Infinity;
  const k = Math.min(width / 1920, room / 1080);
  deck.style.transform = `translateX(${(width - 1920 * k) / 2}px) scale(${k})`;
  stage.style.height = 1080 * k + "px";
}

function slidesView(view, lesson) {
  const list = lesson.slides, key = "slide-" + lesson.n;
  let at = Math.min(store.get(key, 0), list.length - 1);
  const next = COHUB.lesson(lesson.n + 1);
  const guides = guideList().filter(g => g.lessons.includes(lesson.n));
  const groups = [...new Set(list.map(s => s.group))];
  view.innerHTML = `<div class="show w wide">
    <h1 class="sr">ស្លាយមេរៀនទី ${lesson.n}</h1>
    <div class="player" id="player">
      <div class="stage" id="stage"><div class="deck" aria-live="polite"></div></div>
      <div class="bar-s">
        <button id="prev">ថយក្រោយ</button>
        <label><span class="sr">រើសស្លាយ</span><select id="jump">${groups.map(g => `<optgroup label="${g}">${list.map((s, i) => s.group === g ? `<option value="${i}">${i + 1}/${list.length} · ${s.title}</option>` : "").join("")}</optgroup>`).join("")}</select></label>
        <button id="full">ពេញអេក្រង់</button>
        <button id="next" class="go1">ទៅមុខ</button>
        <i class="line"><b></b></i>
      </div>
    </div>
    <p class="after">${next ? `<a class="btn sun" href="#slides-${next.n}">ទៅមេរៀនទី ${next.n}</a>` : ""}</p>
    ${guides.length ? `<section class="mine"><h2>ធ្វើតាមជំហាន</h2><div class="guides">${guides.map(guideCard).join("")}</div></section>` : ""}
  </div>`;
  const $ = s => view.querySelector(s), stage = $("#stage"), player = $("#player"), deck = stage.firstElementChild;

  function go(i, scroll) {
    if (i < 0 || i >= list.length) return;
    at = i;
    deck.innerHTML = list[i].html;
    $("#jump").value = i;
    $("#prev").disabled = i === 0;
    $("#next").disabled = i === list.length - 1;
    $(".line b").style.width = (i + 1) / list.length * 100 + "%";
    store.set(key, i);
    fitSlide(stage);
    if (scroll && player.getBoundingClientRect().top < 0) player.scrollIntoView();
  }

  $("#prev").onclick = () => go(at - 1, true);
  $("#next").onclick = () => go(at + 1, true);
  $("#jump").onchange = e => go(+e.target.value, true);
  const full = $("#full");
  if (document.fullscreenEnabled) full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : player.requestFullscreen().catch(() => {});
  else full.hidden = true;

  let touch;
  stage.addEventListener("touchstart", e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) go(at + (dx < 0 ? 1 : -1), true);
  });
  const keys = e => {
    if (e.target.closest("select,input,textarea") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(at + 1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(at - 1); }
  };
  const label = () => { full.textContent = document.fullscreenElement ? "បង្រួមវិញ" : "ពេញអេក្រង់"; fitSlide(stage); };
  const watch = new ResizeObserver(() => fitSlide(stage));
  watch.observe(player);
  document.addEventListener("keydown", keys);
  document.addEventListener("fullscreenchange", label);
  go(at);
  return () => { watch.disconnect(); document.removeEventListener("keydown", keys); document.removeEventListener("fullscreenchange", label); };
}
