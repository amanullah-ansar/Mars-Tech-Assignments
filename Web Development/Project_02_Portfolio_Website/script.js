// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

// Typing effect
const phrases = ["Full-Stack Web Developer", "AI & ML Explorer", "Cyber Security Enthusiast"];
let pIdx = 0, cIdx = 0, del = false;
const typingEl = document.getElementById("typingText");
function runTyping() {
  if (!typingEl) return;
  const word = phrases[pIdx];
  typingEl.textContent = del ? word.slice(0, --cIdx) : word.slice(0, ++cIdx);
  if (!del && cIdx === word.length) { del = true; return setTimeout(runTyping, 1400); }
  if (del && cIdx === 0) { del = false; pIdx = (pIdx + 1) % phrases.length; }
  setTimeout(runTyping, del ? 45 : 75);
}
runTyping();

// Scroll reveal + skill bar animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      entry.target.querySelectorAll(".fill").forEach(bar => {
        bar.style.width = bar.dataset.width || "80%";
      });
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Project filtering
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.style.display = (cat === "all" || card.dataset.cat === cat) ? "block" : "none";
    });
  });
});

// Contact form (mailto fallback)
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const msg = document.getElementById("cMsg").value.trim();
    if (!name || !email || !msg) return;
    statusEl.textContent = "Opening your email client...";
    window.location.href = `mailto:your.email@example.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg + "\n\nFrom: " + email)}`;
    form.reset();
  });
}

// Back to top + footer year
const backTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (backTop) backTop.style.display = window.scrollY > 350 ? "block" : "none";
});
if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
