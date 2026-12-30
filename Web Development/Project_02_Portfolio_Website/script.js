const roles = [
  "AI & Cyber Security Student",
  "Aspiring Ethical Hacker",
  "Machine Learning Enthusiast",
  "Full-Stack Web Developer"
];

let roleIdx = 0;
let charIdx = 0;
let deleting = false;
const badgeEl = document.querySelector(".badge");

function typeLoop() {
  if (!badgeEl) return;
  const current = roles[roleIdx];
  if (!deleting) {
    badgeEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    badgeEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 75);
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

typeLoop();
