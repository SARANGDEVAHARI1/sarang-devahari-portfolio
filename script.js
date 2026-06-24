const header = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const canAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    const headerHeight = header?.getBoundingClientRect().height ?? 0;
    const isStaticHeader = header ? getComputedStyle(header).position === "static" : false;
    const offset = isStaticHeader ? 18 : headerHeight + 18;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: canAnimate ? "smooth" : "auto",
    });
  });
});

const sectionMap = navLinks
  .map((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    return target ? { link, target } : null;
  })
  .filter(Boolean);

const setActiveNav = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
  });
};

const revealTargets = document.querySelectorAll(
  ".section-kicker, .section-heading, .split-section h2, .text-panel, .card-grid article, .project-card, .timeline article, .credential-card, .contact-title, .contact-panel"
);

revealTargets.forEach((target) => target.classList.add("fade-scroll"));

if (canAnimate && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));

  const navObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible?.target?.id) {
        setActiveNav(visible.target.id);
      }
    },
    { rootMargin: "-35% 0px -45% 0px", threshold: [0.12, 0.24, 0.4] }
  );

  sectionMap.forEach(({ target }) => navObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}
