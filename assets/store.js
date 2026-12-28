// Saved progress lives only in this browser. It may be unavailable, so every call is guarded.
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("cohub-" + key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("cohub-" + key, JSON.stringify(value)); } catch {}
  },
};
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
