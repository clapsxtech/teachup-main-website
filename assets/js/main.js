(() => {
  document.documentElement.classList.remove("no-js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sticky nav state
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("mobileMenu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Staggered reveal
  document.querySelectorAll(".bento, .people, .journey, .stats__grid").forEach((group) => {
    group.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", `${i * 0.09}s`));
  });
  const reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  }

  // Count-up numbers
  const counters = document.querySelectorAll("[data-count]");
  const fmt = (el, v) => (el.textContent = `${el.dataset.prefix || ""}${v}${el.dataset.suffix || ""}`);
  const run = (el) => {
    const end = +el.dataset.count;
    if (reduce || end === 0) return fmt(el, end);
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      fmt(el, Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } });
  }, { threshold: 0.6 });
  counters.forEach((c) => cio.observe(c));

  // Hero parallax on floating cards
  const visual = document.querySelector(".hero__visual");
  if (visual && !reduce && matchMedia("(pointer: fine)").matches) {
    const floats = visual.querySelectorAll("[data-depth]");
    visual.addEventListener("pointermove", (e) => {
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      floats.forEach((f) => {
        const d = +f.dataset.depth * 22;
        f.style.transform = `translate(${x * d}px, ${y * d}px)`;
      });
    });
    visual.addEventListener("pointerleave", () => floats.forEach((f) => (f.style.transform = "")));
  }

  // Only one FAQ open at a time
  const faqs = document.querySelectorAll(".faq__list details");
  faqs.forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) faqs.forEach((o) => o !== d && (o.open = false));
  }));

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
