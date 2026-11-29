const stage = document.getElementById('carouselStage');
const cards = Array.from(document.querySelectorAll('.card'));
const glow = document.getElementById('glow');
const activeTitle = document.getElementById('activeTitle');
const activeSub = document.getElementById('activeSub');
const counter = document.getElementById('counter');
const counterTotal = document.getElementById('counterTotal');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
counterTotal.textContent = `/ ${String(cards.length).padStart(2, '0')}`;

// Build pagination dots
cards.forEach((_, idx) => {
  const dot = document.createElement('button');
  dot.className = 'c-dot';
  dot.setAttribute('aria-label', `Go to series ${idx + 1}`);
  dot.addEventListener('click', () => {
    currentIndex = idx;
    updateCarousel();
  });
  dotsContainer.appendChild(dot);
});

const carouselDots = Array.from(document.querySelectorAll('.c-dot'));

function getCircularOffset(index, active, total) {
  let offset = index - active;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

function updateCarousel() {
  const total = cards.length;
  const isMobile = window.innerWidth <= 768;
  const stepX = isMobile ? 155 : 225;

  cards.forEach((card, index) => {
    const offset = getCircularOffset(index, currentIndex, total);
    const abs = Math.abs(offset);

    // Subtle arched curve: outer cards step slightly down & back in Z
    const translateX = offset * stepX;
    const translateY = abs * 10;
    const translateZ = -abs * 85;
    const rotateY = offset * -14;
    const scale = abs === 0 ? 1.06 : Math.max(0.8, 1 - abs * 0.045);

    card.classList.toggle('active', index === currentIndex);
    card.style.zIndex = 20 - abs;
    card.style.opacity = abs > 3 ? '0' : '1';
    card.style.pointerEvents = abs > 3 ? 'none' : 'auto';
    card.style.filter = abs === 0 ? 'brightness(1)' : `brightness(${Math.max(0.45, 0.85 - abs * 0.12)})`;
    card.style.transform = `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
  });

  carouselDots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentIndex);
  });

  const activeCard = cards[currentIndex];
  glow.style.background = activeCard.getAttribute('data-color') || '#e2b872';
  activeTitle.textContent = activeCard.getAttribute('data-title');
  activeSub.textContent = activeCard.getAttribute('data-sub');
  counter.textContent = String(currentIndex + 1).padStart(2, '0');
}

function stepCarousel(direction) {
  currentIndex = (currentIndex + direction + cards.length) % cards.length;
  updateCarousel();
}

nextBtn.addEventListener('click', () => stepCarousel(1));
prevBtn.addEventListener('click', () => stepCarousel(-1));

cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    if (index !== currentIndex) {
      currentIndex = index;
      updateCarousel();
    }
  });
});

// Keyboard arrow support when near #featured
window.addEventListener('keydown', (e) => {
  const rect = document.getElementById('featured').getBoundingClientRect();
  const inView = rect.top < window.innerHeight && rect.bottom > 0;
  if (!inView) return;

  if (e.key === 'ArrowRight') stepCarousel(1);
  if (e.key === 'ArrowLeft') stepCarousel(-1);
});

// Drag / swipe support
let pointerStartX = null;
stage.addEventListener('pointerdown', (e) => {
  pointerStartX = e.clientX;
});

stage.addEventListener('pointerup', (e) => {
  if (pointerStartX === null) return;
  const deltaX = e.clientX - pointerStartX;
  pointerStartX = null;
  if (Math.abs(deltaX) > 45) {
    stepCarousel(deltaX < 0 ? 1 : -1);
  }
});

window.addEventListener('resize', updateCarousel);

// Side Dots Scroll Watcher
const sections = document.querySelectorAll('section');
const dots = document.querySelectorAll('.dot');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 300) {
      current = section.getAttribute('id');
    }
  });

  dots.forEach(dot => {
    dot.classList.remove('active');
    if (dot.getAttribute('href') === `#${current}`) {
      dot.classList.add('active');
    }
  });
});

updateCarousel();
