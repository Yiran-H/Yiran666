/**
 * data/pets.js
 * ─────────────────────────────────────────────────
 *  The pets section above the visitor map.
 *  Put photos in assets/img/pets/ and list them below.
 *  The section stays hidden until at least one photo is listed.
 * ─────────────────────────────────────────────────
 */

const PETS = {
  title: "Meet Belle (贝)",
  html:  `Belle is an orange-and-white domestic shorthair born on August 7, 2026. She came from Alabama,
          where she was once on the euthanasia list, and she was born without a tail.
          She loves zooming around the house or watching the world from the windowsill, and she is curious about absolutely everything.`,
  photos: [
    { src: "assets/img/pets/3.jpeg", alt: "Belle looking up from a fluffy cat bed" },
    { src: "assets/img/pets/1.jpeg", alt: "Belle resting in the sun on her cat tree" },
    { src: "assets/img/pets/2.jpeg", alt: "Belle watching the world through the window" },
  ],
};

/* ─── RENDER ─── */
document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("pets");
  if (!section) return;
  if (!PETS.photos.length) { section.hidden = true; return; }

  section.querySelector(".section-title").textContent = PETS.title;
  section.querySelector(".pets-text").innerHTML = PETS.html;

  const track = section.querySelector(".pets-track");
  const dots  = section.querySelector(".pets-dots");
  track.innerHTML = PETS.photos.map(p =>
    `<img class="pet-photo" src="${p.src}" alt="${p.alt || ""}" loading="lazy">`
  ).join("");
  dots.innerHTML = PETS.photos.map((_, i) =>
    `<button class="pets-dot" aria-label="Photo ${i + 1}" data-i="${i}"></button>`
  ).join("");

  let current = 0;
  const n = PETS.photos.length;
  function show(i) {
    current = (i + n) % n;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.querySelectorAll(".pets-dot").forEach((d, j) => d.classList.toggle("active", j === current));
  }

  section.querySelector(".pets-prev").addEventListener("click", () => show(current - 1));
  section.querySelector(".pets-next").addEventListener("click", () => show(current + 1));
  dots.addEventListener("click", e => {
    const d = e.target.closest(".pets-dot");
    if (d) show(+d.dataset.i);
  });

  // swipe on touch screens
  let startX = null;
  track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });

  if (n < 2) section.querySelectorAll(".pets-nav, .pets-dots").forEach(el => el.hidden = true);
  show(0);
});
