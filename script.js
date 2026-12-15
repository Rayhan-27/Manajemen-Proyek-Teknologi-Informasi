// Menu mobile
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Animasi muncul saat scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Counter angka di hero
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = +el.dataset.count;
  let n = 0;
  const tick = () => {
    n += 1;
    el.textContent = n;
    if (n < target) setTimeout(tick, 900 / target);
  };
  tick();
});

// Demo tracker pengiriman
const btn = document.getElementById("demoBtn");
const steps = [...document.querySelectorAll("#progress .p-step")];
const drone = document.getElementById("droneIcon");
const dStatus = document.getElementById("dStatus");
const dBat = document.getElementById("dBat");
const dBatBar = document.getElementById("dBatBar");
const dDist = document.getElementById("dDist");
const sky = drone.parentElement;

const stages = [
  { label: "Pesanan diterima", pos: 0, bat: 100, dist: "1,2 km" },
  { label: "Makanan disiapkan", pos: 0, bat: 100, dist: "1,2 km" },
  { label: "Drone terbang", pos: 0.55, bat: 82, dist: "0,5 km" },
  { label: "Mendarat", pos: 1, bat: 71, dist: "0 km" },
];

function render(i) {
  const s = stages[i];
  steps.forEach((el, idx) => {
    el.classList.toggle("on", idx === i);
    el.classList.toggle("done", idx < i);
  });
  const w = sky.clientWidth;
  const start = w * 0.08 - 22;
  const end = w * 0.92 - 22;
  drone.style.left = start + (end - start) * s.pos + "px";
  dStatus.textContent = s.label;
  dBat.textContent = s.bat + "%";
  dBatBar.style.width = s.bat + "%";
  dDist.textContent = s.dist;
}

let running = false;
btn.addEventListener("click", () => {
  if (running) return;
  running = true;
  btn.textContent = "Sedang berjalan...";
  let i = 0;
  render(0);
  const timer = setInterval(() => {
    i += 1;
    render(i);
    if (i === stages.length - 1) {
      clearInterval(timer);
      setTimeout(() => {
        running = false;
        btn.textContent = "↻ Ulangi simulasi";
      }, 1200);
    }
  }, 2000);
});
