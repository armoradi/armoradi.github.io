// Small behaviours for a paper page (.cc-page): sections fade in when they are scrolled to, videos marked
// data-autoplay play only while they are on screen, and numbers marked data-count count up the first time they are seen.
// Visitors who ask their system for reduced motion get the page without any of this (videos keep their controls).
(function () {
  const page = document.querySelector(".cc-page");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!page || calm || !("IntersectionObserver" in window)) return;

  // fade sections in
  page.classList.add("cc-anim"); // the hidden start state applies only once this script runs
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }),
    { threshold: 0.12 }
  );
  page.querySelectorAll(".cc-reveal").forEach((el) => reveal.observe(el));

  // play videos only while at least half of them is visible
  const watch = new IntersectionObserver(
    (entries) => entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())),
    {
      threshold: 0.5,
    }
  );
  page.querySelectorAll("video[data-autoplay]").forEach((v) => watch.observe(v));

  // count numbers up from zero, keeping the decimals of the target
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split(".")[1] || "").length;
    const start = performance.now();
    function step(now) {
      const k = Math.min((now - start) / 900, 1);
      el.textContent = (target * (1 - Math.pow(1 - k, 3))).toFixed(decimals);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const counter = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        countUp(e.target);
        counter.unobserve(e.target);
      }),
    { threshold: 0.6 }
  );
  page.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));
})();
