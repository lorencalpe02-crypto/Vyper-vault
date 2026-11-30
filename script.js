// 1. Bilibili Pop-up Modal Logic
const openModalBtn = document.getElementById('openBilibiliModal');
const closeModalBtn = document.getElementById('closeBilibiliModal');
const bilibiliModal = document.getElementById('bilibiliModal');

if (openModalBtn && bilibiliModal) {
  openModalBtn.addEventListener('click', () => {
    bilibiliModal.classList.add('open');
  });

  closeModalBtn.addEventListener('click', () => {
    bilibiliModal.classList.remove('open');
  });

  // Isara kapag pinindot ang labas ng modal box
  bilibiliModal.addEventListener('click', (e) => {
    if (e.target === bilibiliModal) {
      bilibiliModal.classList.remove('open');
    }
  });
}

// 2. Touch & Tap Support para sa Mobile/iPad Featured Slider
const trackContainers = document.querySelectorAll('.slider-track-container');
const allCards = document.querySelectorAll('.card');

allCards.forEach(card => {
  card.addEventListener('click', (e) => {
    // Kapag hindi yung "WATCH" link ang pinindot, i-toggle ang glow at pause state
    if (!e.target.classList.contains('card-btn')) {
      const container = card.closest('.slider-track-container');
      const isAlreadyTapped = card.classList.contains('tapped');

      // I-reset muna lahat ng cards
      allCards.forEach(c => c.classList.remove('tapped'));
      trackContainers.forEach(tc => tc.classList.remove('paused'));

      if (!isAlreadyTapped) {
        card.classList.add('tapped');
        if (container) container.classList.add('paused');
      }
    }
  });
});

// Kapag pinindot ang labas ng cards sa mobile, ituloy ulit ang pag-slide
document.addEventListener('click', (e) => {
  if (!e.target.closest('.card')) {
    allCards.forEach(c => c.classList.remove('tapped'));
    trackContainers.forEach(tc => tc.classList.remove('paused'));
  }
});

// 3. Side Dots Scroll Watcher
const sections = document.querySelectorAll('section');
const dots = document.querySelectorAll('.dot');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 300) {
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
