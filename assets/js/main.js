{
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 1001px)");
  const vh = () => innerHeight;

  // Nav turns solid after the hero starts scrolling; mobile menu
  const nav = document.getElementById("nav");
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  const mbar = document.getElementById("mbar");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open)); menu.hidden = !open;
    nav.classList.toggle("solid", open || scrollY > 40);
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Split the statement into words so each can light up (again after a language switch: lang.js)
  const say = document.querySelector("[data-words]");
  const sayBits = [];
  const splitSay = () => {
    sayBits.length = 0;
    if (!say) return;
    [...say.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part.trim()) { frag.append(part); return; }
          const s = document.createElement("span");
          s.className = "w"; s.textContent = part; frag.append(s); sayBits.push(s);
        });
        node.replaceWith(frag);
      } else if (node.classList && node.classList.contains("pic")) sayBits.push(node);
    });
  };
  splitSay();

  const hero = document.querySelector(".hero");
  const objs = [...document.querySelectorAll(".obj")];
  const hs = document.querySelector(".hs");
  const track = document.querySelector(".hs__track");
  let mx = 0, my = 0;

  const sizeHS = () => {
    if (!hs) return;
    if (!wide.matches || reduce) { hs.style.height = ""; return; }
    const extra = track.scrollWidth - innerWidth;
    hs.style.height = `${vh() + Math.max(extra, 0)}px`;
  };

  const frame = () => {
    const y = scrollY;
    nav.classList.toggle("solid", y > 40 || !menu.hidden);
    // Phone action bar appears once the hero buttons have scrolled away
    const nearEnd = y + vh() > document.documentElement.scrollHeight - 420;
    mbar.classList.toggle("show", y > hero.offsetHeight * 0.75 && !nearEnd);

    // Hero: giant word lifts, teacher sinks, objects drift outward
    if (!reduce) {
      const p = Math.min(Math.max(y / hero.offsetHeight, 0), 1);
      hero.style.setProperty("--p", p.toFixed(4));
      objs.forEach((o) => {
        const dx = +o.dataset.x * p + mx * +o.dataset.x * 0.12;
        const dy = +o.dataset.y * p + my * Math.abs(+o.dataset.y) * 0.12;
        o.style.transform = `translate(${dx}px, ${dy}px) rotate(${+o.dataset.r * (0.4 + p)}deg)`;
      });
    }

    // Statement: words light up as the reading line passes them
    const line = vh() * 0.72;
    sayBits.forEach((b) => b.classList.toggle("on", reduce || b.getBoundingClientRect().top < line));

    // Pinned section scrolls sideways
    if (hs && wide.matches && !reduce) {
      const r = hs.getBoundingClientRect();
      const span = hs.offsetHeight - vh();
      const prog = Math.min(Math.max(-r.top / span, 0), 1);
      track.style.transform = `translate3d(${-prog * (track.scrollWidth - innerWidth)}px,0,0)`;
    }
    ticking = false;
  };
  let ticking = false;
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", () => { sizeHS(); if (innerWidth > 1000) setMenu(false); request(); });
  wide.addEventListener("change", () => { sizeHS(); request(); });
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; request(); });
  }
  addEventListener("load", () => { sizeHS(); request(); });
  document.addEventListener("langchange", () => { splitSay(); sizeHS(); request(); });
  sizeHS(); frame();

  // Halftone portraits reveal colour from the pointer; on touch, when centred
  document.querySelectorAll(".person").forEach((p) => {
    p.addEventListener("pointerenter", (e) => {
      const r = p.querySelector(".person__pic").getBoundingClientRect();
      p.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
      p.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });
  if (matchMedia("(hover: none)").matches) {
    const litObserver = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)), { rootMargin: "-35% 0px -35% 0px" });
    document.querySelectorAll(".person").forEach((p) => litObserver.observe(p));
  }

  // Stages: the big number follows the stage in view
  const num = document.querySelector(".stages__num");
  const stageObserver = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    document.querySelectorAll(".st").forEach((s) => s.classList.toggle("on", s === e.target));
    num.style.setProperty("--i", e.target.dataset.i);
  }), { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll(".st").forEach((s) => stageObserver.observe(s));

  // Stage deck on phones: dots follow the card in view
  const deck = document.querySelector(".stages__list");
  const dots = document.querySelectorAll(".dots i");
  const deckObserver = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) dots.forEach((d, i) => d.classList.toggle("on", i === +e.target.dataset.i));
  }), { root: deck, threshold: 0.6 });
  document.querySelectorAll(".st").forEach((s) => deckObserver.observe(s));

  // Course introduction: the poster becomes YouTube's player only when pressed, so the page loads nothing from YouTube
  // before that. Without JavaScript (or with Ctrl/Cmd-click) the link simply opens the video on YouTube.
  document.querySelectorAll("[data-yt]").forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    f.title = a.textContent.trim();
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    a.replaceWith(f);
    f.focus();
  }));

  // One FAQ open at a time
  const faqs = document.querySelectorAll(".faq__list details");
  faqs.forEach((d) => d.addEventListener("toggle", () => { if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; }); }));

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
