// English or Malayalam. Malayalam here is a mix, as Kerala's teachers speak it: Malayalam sentences with app names and
// tech words left in English. Each translated element carries its Malayalam HTML in data-ml; the English is the page
// as written. The choice is remembered on this device, and ?lang=ml or ?lang=en in the address picks one (for ads).
// Runs before main.js, which re-splits the scroll-lit statement on "langchange".
(() => {
  const KEY = "teachup-lang";
  const els = [...document.querySelectorAll("[data-ml]")];
  const en = new Map(els.map((el) => [el, el.innerHTML]));
  const titles = { en: document.title, ml: "TeachUp by Skillvard | ഓൺലൈൻ ടീച്ചിംഗും AI-യും, മലയാളത്തിൽ" };
  const buttons = document.querySelectorAll("[data-lang-toggle]");
  let current = "en";

  const apply = (lang) => {
    current = lang;
    document.documentElement.lang = lang;
    els.forEach((el) => { el.innerHTML = lang === "ml" ? el.dataset.ml : en.get(el); });
    document.title = titles[lang];
    buttons.forEach((b) => {
      const other = lang === "ml" ? "en" : "ml";
      b.lang = other;
      b.textContent = other === "ml" ? "മലയാളം" : "English";
      b.setAttribute("aria-label", other === "ml" ? "മലയാളത്തിൽ കാണാം" : "View in English");
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  };
  const save = (lang) => { try { localStorage.setItem(KEY, lang); } catch { /* private mode */ } };

  const asked = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* private mode */ }
  const ok = (l) => l === "ml" || l === "en";
  const start = ok(asked) ? asked : ok(saved) ? saved : (navigator.languages || []).some((l) => /^ml\b/i.test(l)) ? "ml" : "en";
  if (ok(asked)) save(asked);
  if (start === "ml") apply("ml");

  buttons.forEach((b) => b.addEventListener("click", () => {
    const next = current === "ml" ? "en" : "ml";
    save(next);
    apply(next);
  }));
})();
