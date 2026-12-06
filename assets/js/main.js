{
  const root = document.documentElement;
  root.classList.add("js");

  // Shadow under the sticky header once the page scrolls
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("resize", () => { if (innerWidth > 1000) setMenu(false); });

  // Reveal on scroll, staggered within a group
  document.querySelectorAll(".products, .people, .stages").forEach((g) =>
    g.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", `${i * 0.08}s`))
  );
  const items = document.querySelectorAll(".reveal");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => revealer.observe(el));
  }

  // Keep one FAQ answer open at a time
  const faqs = document.querySelectorAll(".faq__list details");
  faqs.forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
  }));

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
