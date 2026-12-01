/* =========================================================
   FEATURED INFINITE AUTO-SCROLL & MANUAL DRAG SLIDER
   ========================================================= */
(function initFeaturedSlider() {
  const wrapper = document.getElementById('featured-slider');
  const track = document.getElementById('slider-track');
  if (!wrapper || !track) return;

  // Duplicate items for seamless infinite loop
  track.innerHTML += track.innerHTML;

  let scrollPos = 0;
  let isDragging = false;
  let startX = 0;
  let dragStartScroll = 0;
  const autoSpeed = 0.6;

  function step() {
    const halfWidth = track.scrollWidth / 2;

    if (!isDragging) {
      scrollPos += autoSpeed;
    }

    if (scrollPos >= halfWidth) {
      scrollPos -= halfWidth;
    } else if (scrollPos < 0) {
      scrollPos += halfWidth;
    }

    track.style.transform = `translate3d(${-scrollPos}px, 0, 0)`;
    requestAnimationFrame(step);
  }

  // Mouse Events
  wrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX;
    dragStartScroll = scrollPos;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    scrollPos = dragStartScroll - dx;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Events
  wrapper.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].pageX;
    dragStartScroll = scrollPos;
  }, { passive: true });

  wrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].pageX - startX;
    scrollPos = dragStartScroll - dx;
  }, { passive: true });

  wrapper.addEventListener('touchend', () => {
    isDragging = false;
  });

  requestAnimationFrame(step);
})();
