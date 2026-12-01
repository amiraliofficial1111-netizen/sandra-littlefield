(() => {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const year = document.getElementById("year");
  const navLinks = nav ? [...nav.querySelectorAll("a")] : [];

  if (year) year.textContent = String(new Date().getFullYear());

  // Keep address bar clean: no ?query, no #hash, no index.html
  const cleanUrl = () => {
    const path = window.location.pathname.replace(/\/index\.html$/i, "/");
    const clean = `${window.location.origin}${path || "/"}`;
    if (window.location.href !== clean) {
      window.history.replaceState(null, "", clean);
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
  }

  // Smooth scroll without putting #section in the URL
  const scrollToTarget = (hash) => {
    if (!hash || hash === "#") return false;
    const id = hash.slice(1);
    const target = document.getElementById(id);
    if (!target) return false;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    cleanUrl();
    return true;
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") {
        event.preventDefault();
        cleanUrl();
        return;
      }

      if (scrollToTarget(hash)) {
        event.preventDefault();
        if (nav && navToggle) {
          nav.classList.remove("open");
          navToggle.classList.remove("active");
        }
      }
    });
  });

  // Highlight current section in nav
  const sections = [
    ["#home", document.getElementById("home")],
    ["#about-book", document.getElementById("about-book")],
    ["#mystery", document.getElementById("mystery")],
    ["#author", document.getElementById("author")],
    ["#contact", document.getElementById("contact")],
  ].filter(([, el]) => el);

  const setActiveLink = () => {
    const offset = window.scrollY + 120;
    let current = "#home";

    sections.forEach(([hash, el]) => {
      if (el.offsetTop <= offset) current = hash;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === current);
    });

    // Ensure hash/query never sticks while scrolling
    if (window.location.hash || window.location.search) {
      cleanUrl();
    }
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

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
    ".intro, .the-book-copy, .element, .quote-banner blockquote, .author-photo, .author-copy, .reading, .faq, .final-cta-content"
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
})();
