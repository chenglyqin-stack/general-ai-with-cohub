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
  // Keep the whole slide and its buttons on the screen, also on a tablet held sideways.
  const player = stage.closest(".player"), bar = player.querySelector(".bar-s").offsetHeight;
  const tall = document.documentElement.clientHeight, above = player.getBoundingClientRect().top + scrollY;
  const left = tall - above - bar;
  const room = full ? player.clientHeight - bar : left > tall * .55 ? left : Math.max(tall - 61 - bar, 200);
  const k = Math.min(width / 1920, room / 1080);
  deck.style.transform = `translateX(${(width - 1920 * k) / 2}px) scale(${k})`;
  stage.style.height = 1080 * k + "px";
}

function slidesView(view, lesson) {
  const list = lesson.slides, key = "slide-" + lesson.n;
  const last = list.length - 1;
  let at = Math.min(store.get(key, 0), last);
  // A finished lesson opens from its first slide again.
  if (at === last) { store.set("done-" + lesson.n, true); at = 0; }
  const next = COHUB.lesson(lesson.n + 1);
  const guides = guideList().filter(g => g.lessons.includes(lesson.n));
  const groups = [...new Set(list.map(s => s.group))];
  view.innerHTML = `<div class="show w wide">
    <h1 class="sr">ស្លាយមេរៀនទី ${lesson.n}</h1>
    <div class="player" id="player">
      <div class="screen-s">
        <div class="stage" id="stage"><div class="deck" aria-live="polite"></div></div>
        <button class="arr back" aria-label="ថយក្រោយ">‹</button><button class="arr on" aria-label="ទៅមុខ">›</button>
      </div>
      <div class="bar-s">
        <button id="prev">ថយក្រោយ</button>
        <label><span class="sr">រើសស្លាយ</span><select id="jump">${groups.map(g => `<optgroup label="${g}">${list.map((s, i) => s.group === g ? `<option value="${i}">ស្លាយ ${i + 1}/${list.length} · ${s.title}</option>` : "").join("")}</optgroup>`).join("")}</select></label>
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
    if (i > last && next) { location.hash = "#slides-" + next.n; return; }
    if (i < 0 || i > last) return;
    at = i;
    deck.innerHTML = list[i].html;
    $("#jump").value = i;
    $("#prev").disabled = $(".back").disabled = i === 0;
    $("#next").disabled = $(".on").disabled = i === last && !next;
    if (i === last) store.set("done-" + lesson.n, true);
    $(".line b").style.width = (i + 1) / list.length * 100 + "%";
    store.set(key, i);
    fitSlide(stage);
    if (scroll && player.getBoundingClientRect().top < 0) player.scrollIntoView();
  }

  // Android can drop the click of a tap that follows a swipe, so the buttons also act on the touch itself.
  const press = (selector, step) => view.querySelectorAll(selector).forEach(b => {
    let from;
    b.onclick = () => go(at + step, true);
    b.addEventListener("touchstart", e => { from = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
    b.addEventListener("touchend", e => {
      const to = e.changedTouches[0];
      if (!from || Math.hypot(to.clientX - from.clientX, to.clientY - from.clientY) > 12) return;
      e.preventDefault();
      go(at + step, true);
    });
  });
  press("#prev,.back", -1);
  press("#next,.on", 1);
  $("#jump").onchange = e => go(+e.target.value, true);
  const full = $("#full");
  if (document.fullscreenEnabled) full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : player.requestFullscreen().catch(() => {});
  else full.hidden = true;

  // Real-use slides: tap a person to see their example, or copy the Prompt or the answer.
  deck.onclick = async e => {
    const who = e.target.closest("[data-go]"), copy = e.target.closest(".cp-s");
    if (who) return go(list.findIndex(s => s.id === who.dataset.go), true);
    if (!copy) return;
    const from = copy.parentElement.querySelector(".say,.ans"), was = copy.textContent;
    try { await navigator.clipboard.writeText(from.innerText.trim()); copy.textContent = "ចម្លងហើយ ✓"; setTimeout(() => copy.textContent = was, 2000); }
    catch { getSelection().selectAllChildren(from); }
  };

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
