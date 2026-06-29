// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Subtle reveal-on-scroll
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.15 });

document.querySelectorAll(".project, .about, .role").forEach((el) => observer.observe(el));
