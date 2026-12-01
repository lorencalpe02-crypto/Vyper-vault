/* =========================================================
   DUAL-ROW INFINITE AUTO-SCROLL & MANUAL DRAG SLIDER
   ========================================================= */
(function initDualSlider() {
  const wrapper = document.getElementById('featured-slider');
  const track = document.getElementById('slider-track');
  if (!wrapper || !track) return;

  // Duplicate the rows for seamless infinite scrolling loop
  const rows = track.querySelectorAll('.slider-row');
  rows.forEach(row => {
    row.innerHTML += row.innerHTML;
  });

  let scrollPos = 0;
  let isDragging = false;
  let startX = 0;
  let dragStartScroll = 0;
  const autoSpeed = 0.55; // Bilis ng auto-scroll

  function step() {
    // Kuhanin ang kalahati ng lapad ng row para sa infinite loop threshold
    const sampleRow = track.querySelector('.slider-row');
    const halfWidth = sampleRow ? sampleRow.scrollWidth / 2 : 0;

    if (!isDragging) {
      scrollPos += autoSpeed;
    }

    if (halfWidth > 0) {
      if (scrollPos >= halfWidth) {
        scrollPos -= halfWidth;
      } else if (scrollPos < 0) {
        scrollPos += halfWidth;
      }
    }

    track.style.transform = `translate3d(${-scrollPos}px, 0, 0)`;
    requestAnimationFrame(step);
  }

  // Mouse Drag Events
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

  // Touch Swipe Events (Mobile)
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
