// Malayalam (the default) or English. The page is written in Malayalam, a mix as Kerala's teachers speak it: Malayalam
// sentences with app names and tech words left in English. Each translated element carries its English HTML in data-en.
// Everyone starts in Malayalam; a visitor who picks English keeps it on this device, and ?lang=en or ?lang=ml in the
// address picks one (for ads). Runs before main.js, which re-splits the scroll-lit statement on "langchange".
(() => {
  const KEY = "teachup-lang";
  const els = [...document.querySelectorAll("[data-en]")];
  const ml = new Map(els.map((el) => [el, el.innerHTML]));
  const titles = { ml: document.title, en: "TeachUp by Skillvard | Online teaching and AI skills for Kerala's teachers" };
  const buttons = document.querySelectorAll("[data-lang-toggle]");
  let current = "ml";

  const apply = (lang) => {
    current = lang;
    document.documentElement.lang = lang;
    els.forEach((el) => { el.innerHTML = lang === "en" ? el.dataset.en : ml.get(el); });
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
  const start = ok(asked) ? asked : ok(saved) ? saved : "ml";
  if (ok(asked)) save(asked);
  if (start === "en") apply("en");

  buttons.forEach((b) => b.addEventListener("click", () => {
    const next = current === "ml" ? "en" : "ml";
    save(next);
    apply(next);
  }));
})();
