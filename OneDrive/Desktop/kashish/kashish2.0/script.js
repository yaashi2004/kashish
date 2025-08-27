// Simple Slider functionality
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const track = document.querySelector(".slider-track");

if (prev && next && track) {
  prev.addEventListener("click", () => {
    track.scrollBy({ left: -220, behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    track.scrollBy({ left: 220, behavior: "smooth" });
  });
}

// Contact form (demo alert)
document.querySelector("form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! We will get back to you soon.");
});
