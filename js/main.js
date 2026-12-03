(() => {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  // Match hero book height exactly to hero text block on desktop
  const syncHeroBookSize = () => {
    const text = document.querySelector(".hero-text");
    const cover = document.querySelector(".hero-book-cover");
    if (!text || !cover) return;

    cover.style.height = "";
    cover.style.width = "";
    cover.style.maxHeight = "";
    cover.style.maxWidth = "";

    if (window.innerWidth <= 960) return;

    const textHeight = Math.ceil(text.getBoundingClientRect().height);
    const target = Math.max(Math.round(textHeight * 1.18), 420);
    cover.style.height = `${target}px`;
    cover.style.width = "auto";
    cover.style.maxHeight = `${target}px`;
    cover.style.maxWidth = "min(100%, 740px)";
  };

  // Keep address bar clean: no ?query, no #hash
  const cleanUrl = () => {
    const path = window.location.pathname.replace(/\/index\.html$/i, "/");
    const clean = `${window.location.origin}${path || "/"}`;
    if (
      window.location.search ||
      window.location.hash ||
      /\/index\.html$/i.test(window.location.pathname)
    ) {
      if (window.location.href !== clean) {
        window.history.replaceState(null, "", clean);
      }
    }
  };

  cleanUrl();

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      navToggle.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.classList.remove("active");
      });
    });
  }

  // Social / empty links should not jump
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      cleanUrl();
    });
  });

  // Only one FAQ open at a time
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Scroll reveals
  const revealTargets = document.querySelectorAll(
    ".intro, .the-book-copy, .element, .quote-banner blockquote, .author-photo, .author-copy, .reading, .faq, .final-cta-content, .page-hero-content"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }

  const heroCover = document.querySelector(".hero-book-cover");
  const runSync = () => {
    syncHeroBookSize();
  };
  runSync();
  [50, 150, 400, 900].forEach((ms) => setTimeout(runSync, ms));
  window.addEventListener("resize", runSync, { passive: true });
  window.addEventListener("load", runSync);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(runSync).catch(() => {});
  }
  if (heroCover) {
    if (heroCover.complete) runSync();
    else heroCover.addEventListener("load", runSync);
  }
})();
