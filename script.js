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

  bilibiliModal.addEventListener('click', (e) => {
    if (e.target === bilibiliModal) {
      bilibiliModal.classList.remove('open');
    }
  });
}

// 2. Interactive Touch-Hold Drag + Auto Infinite Marquee Slider
function initDraggableMarquee(trackId, direction = 1, baseSpeed = 0.6) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const container = track.parentElement;

  let currentX = 0;
  let isDragging = false;
  let isHovering = false;
  let startX = 0;
  let prevTranslate = 0;
  let hasMoved = false;
  let activeCard = null;

  // I-animate ang tuloy-tuloy na paggalaw
  function animate() {
    const halfWidth = track.scrollWidth / 2;

    if (!isDragging && !isHovering && halfWidth > 0) {
      currentX += baseSpeed * direction;
    }

    // Seamless infinite loop wrap-around
    if (halfWidth > 0) {
      if (currentX >= 0) {
        currentX -= halfWidth;
      } else if (currentX <= -halfWidth) {
        currentX += halfWidth;
      }
    }

    track.style.transform = `translate3d(${currentX}px, 0, 0)`;
    requestAnimationFrame(animate);
  }

  // Simulan sa gitnang offset kapag pakanan ang galaw para walang putol
  setTimeout(() => {
    if (direction === 1) {
      currentX = -(track.scrollWidth / 2);
    }
    requestAnimationFrame(animate);
  }, 50);

  // Desktop Hover Pause
  container.addEventListener('mouseenter', () => {
    isHovering = true;
  });

  container.addEventListener('mouseleave', () => {
    isHovering = false;
    isDragging = false;
    if (activeCard) {
      activeCard.classList.remove('holding');
      activeCard = null;
    }
  });

  // Pointer Events (Gumagana pareho sa Mobile Touch-Hold at Mouse Drag)
  container.addEventListener('pointerdown', (e) => {
    // Kung yung "WATCH ↗" button mismo ang pinindot, hayaang mag-open ang link
    if (e.target.closest('.card-btn')) return;

    isDragging = true;
    hasMoved = false;
    startX = e.clientX;
    prevTranslate = currentX;

    // Pa-ilawin at i-highlight ang card na hinahawakan (hold)
    const card = e.target.closest('.card');
    if (card) {
      document.querySelectorAll('.card').forEach(c => c.classList.remove('tapped', 'holding'));
      card.classList.add('holding');
      activeCard = card;
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 5) {
      hasMoved = true;
    }
    currentX = prevTranslate + diff;
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;

    if (activeCard) {
      activeCard.classList.remove('holding');
      // Kapag mabilis na tap lang (hindi hinila), panatilihing naka-show ang details ng card
      if (!hasMoved) {
        activeCard.classList.add('tapped');
      }
      activeCard = null;
    }
  });
}

// Row 1: Gumagalaw pakanan (direction = 1), Row 2: Gumagalaw pakaliwa (direction = -1)
initDraggableMarquee('row1', 1, 0.55);
initDraggableMarquee('row2', -1, 0.55);

// Kapag pinindot ang labas ng cards, itago ang tapped overlay
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.card')) {
    document.querySelectorAll('.card').forEach(c => c.classList.remove('tapped'));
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
