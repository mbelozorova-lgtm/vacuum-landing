// ====== ТАЙМЕР НА 24 ЧАСА ======
const timerElement = document.getElementById('countdown');
const endTime = Date.now() + 24 * 60 * 60 * 1000;

function updateTimer() {
  const now = Date.now();
  const diff = Math.max(0, endTime - now);

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');

  if (timerElement) {
    timerElement.textContent = `${hh}:${mm}:${ss}`;
  }
}

updateTimer();
setInterval(updateTimer, 1000);

// ====== ПЛАВНАЯ ПРОКРУТКА (для якорных ссылок на странице) ======
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href');
    const target = document.querySelector(id);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ====== ПРОСТАЯ АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ ======
const revealBlocks = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.15 }
);

revealBlocks.forEach((block) => observer.observe(block));
