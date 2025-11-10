/* ------------------------------
   SHORTCUT HELPERS
------------------------------ */
const $ = (q, ctx = document) => ctx.querySelector(q);
const $$ = (q, ctx = document) => [...ctx.querySelectorAll(q)];

/* ------------------------------
   REVEAL ANIMATION (scroll)
------------------------------ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

$$('.reveal').forEach(el => revealObserver.observe(el));

/* ------------------------------
   NAV ACTIVE ON SCROLL
------------------------------ */
const sections = ['home', 'about', 'skills', 'projects', 'contact'].map(id => ({
  id,
  el: document.getElementById(id),
}));

const navLinks = $$('.nav a');

document.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 150;
  let current = "home";

  for (const sec of sections) {
    if (sec.el.offsetTop <= scrollY) current = sec.id;
  }

  navLinks.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

/* ------------------------------
   THEME TOGGLE
------------------------------ */
const app = $("#app");
const themeBtn = $("#themeBtn");

const savedTheme = localStorage.getItem("murali-theme");
if (savedTheme) app.setAttribute("data-theme", savedTheme);

function toggleTheme() {
  const next =
    app.getAttribute("data-theme") === "dark" ? "light" : "dark";
  app.setAttribute("data-theme", next);
  localStorage.setItem("murali-theme", next);
}

themeBtn.addEventListener("click", toggleTheme);

document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "t" || e.key === "T") toggleTheme();
});

/* ------------------------------
   PROJECT FILTERS
------------------------------ */
const filterButtons = $$('.filters .btn');
const projectCards = $$('#projectGrid .proj');

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const tags = card.dataset.tags;
      const show = filter === "all" || tags.includes(filter);
      card.style.display = show ? "block" : "none";
    });
  });
});

/* ------------------------------
   COPY EMAIL BUTTON
------------------------------ */
$('#copyEmail')?.addEventListener("click", async () => {
  await navigator.clipboard.writeText("muralisai1430@gmail.com");
  const btn = $('#copyEmail');
  btn.textContent = "✅ Copied";
  setTimeout(() => (btn.textContent = "📋 Copy Email"), 1500);
});

/* ------------------------------
   FOOTER YEAR
------------------------------ */
$("#yr").textContent = new Date().getFullYear();

/* ------------------------------
   COMMAND PALETTE
------------------------------ */
const palette = $("#palette");
const paletteInput = $("#paletteInput");
const paletteList = $("#paletteList");
const cmdBtn = $("#cmdBtn");

const commands = [
  { label: "Go: Home", action: () => location.hash = "#home" },
  { label: "Go: About", action: () => location.hash = "#about" },
  { label: "Go: Skills", action: () => location.hash = "#skills" },
  { label: "Go: Projects", action: () => location.hash = "#projects" },
  { label: "Go: Contact", action: () => location.hash = "#contact" },
  { label: "Toggle Theme", action: toggleTheme },
  { label: "Download Resume", action: () => window.open("murali_resume.pdf", "_blank") },
  { label: "Copy Email", action: () => navigator.clipboard.writeText("muralisai1430@gmail.com") },
];

function openPalette() {
  palette.classList.add("show");
  paletteInput.value = "";
  renderPalette(commands);
  paletteInput.focus();
}

function closePalette() {
  palette.classList.remove("show");
}

function renderPalette(items) {
  paletteList.innerHTML = items
    .map(
      (cmd, i) =>
        `<li data-id="${i}">${cmd.label} <span class="small">↵</span></li>`
    )
    .join("");

  $$('#paletteList li').forEach(li => {
    li.addEventListener("click", () => {
      const i = li.dataset.id;
      commands[i].action();
      closePalette();
    });
  });
}

paletteInput.addEventListener("input", () => {
  const q = paletteInput.value.toLowerCase();
  const filtered = commands.filter(c => c.label.toLowerCase().includes(q));
  renderPalette(filtered);
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openPalette();
  }
  if (e.key === "Escape") closePalette();
});

cmdBtn.addEventListener("click", openPalette);

palette.addEventListener("click", (e) => {
  if (e.target === palette) closePalette();
});

/* ------------------------------
   FORCE REVEAL WHEN NAV CLICKED
------------------------------ */
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
          el.classList.add('show');
        }
      });
    }, 300);
  });
});
