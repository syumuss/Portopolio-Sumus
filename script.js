document.getElementById("year").textContent = new Date().getFullYear();

// Tutup menu Bootstrap setelah salah satu tautan navigasi dipilih.
document.querySelectorAll("#navContent .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("navContent");
    if (nav.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});

// Efek reveal ringan saat section/kartu masuk ke viewport.
const revealItems = document.querySelectorAll(".project-card, .skill-row, .about-copy, .contact-panel");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}
