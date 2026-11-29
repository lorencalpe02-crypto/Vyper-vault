const carousel = document.getElementById('carousel');
const cards = document.querySelectorAll('.card');
const glow = document.getElementById('glow');
const activeTitle = document.getElementById('activeTitle');
const activeSub = document.getElementById('activeSub');
const counter = document.getElementById('counter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;

function updateCarousel() {
  cards.forEach((card, index) => {
    card.classList.remove('active', 'left-side', 'right-side');

    if (index === currentIndex) {
      card.classList.add('active');
    } else if (index < currentIndex) {
      card.classList.add('left-side');
    } else {
      card.classList.add('right-side');
    }
  });

  const activeCard = cards[currentIndex];
  
  glow.style.background = activeCard.getAttribute('data-color');
  activeTitle.textContent = activeCard.getAttribute('data-title');
  activeSub.textContent = activeCard.getAttribute('data-sub');

  const currentFormatted = String(currentIndex + 1).padStart(2, '0');
  const totalFormatted = String(cards.length).padStart(2, '0');
  counter.textContent = `${currentFormatted} / ${totalFormatted}`;

  const cardWidth = 230;
  const gap = 24;
  const offset = (currentIndex * (cardWidth + gap)) + (cardWidth / 2);
  carousel.style.transform = `translateX(-${offset}px)`;
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % cards.length;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  updateCarousel();
});

cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    currentIndex = index;
    updateCarousel();
  });
});

// AION 2 Style Side Dots Scroll Watcher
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