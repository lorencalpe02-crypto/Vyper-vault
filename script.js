/* =========================================================
   1. 3D HOME HERO ENGINE (Three.js Gold Sculpture + Embers)
   ========================================================= */
(function initVyper3D() {
  const canvas = document.getElementById('vyper-3d-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.z = 7.5;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  // Metallic Gold Lighting
  scene.add(new THREE.AmbientLight(0x221a0d, 1.5));

  const keyLight = new THREE.PointLight(0xffe599, 3.2, 25);
  keyLight.position.set(4, 4, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xd4af37, 2.6, 25);
  rimLight.position.set(-5, -3, 3);
  scene.add(rimLight);

  const topLight = new THREE.DirectionalLight(0xfff2cc, 1.4);
  topLight.position.set(0, 6, 4);
  scene.add(topLight);

  // 3D Coiled Viper-Crown Geometry
  const sculptureGroup = new THREE.Group();

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.92,
    roughness: 0.22
  });

  const obsidianMaterial = new THREE.MeshStandardMaterial({
    color: 0x111115,
    metalness: 0.85,
    roughness: 0.18
  });

  const knotGeo = new THREE.TorusKnotGeometry(1.55, 0.22, 180, 24, 3, 4);
  sculptureGroup.add(new THREE.Mesh(knotGeo, goldMaterial));

  const innerRingGeo = new THREE.TorusGeometry(1.15, 0.08, 24, 100);
  const innerRing = new THREE.Mesh(innerRingGeo, obsidianMaterial);
  innerRing.rotation.x = Math.PI / 3;
  sculptureGroup.add(innerRing);

  const haloGeo = new THREE.TorusGeometry(2.25, 0.025, 16, 120);
  const haloRing = new THREE.Mesh(haloGeo, goldMaterial);
  haloRing.rotation.x = -Math.PI / 2.6;
  sculptureGroup.add(haloRing);

  scene.add(sculptureGroup);

  // 3D Floating Gold Dust Particles
  const particleCount = window.innerWidth < 768 ? 140 : 260;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 16;
    positions[i + 1] = (Math.random() - 0.5) * 12;
    positions[i + 2] = (Math.random() - 0.5) * 10;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0xf7df8b,
    size: 0.055,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Mouse & Gyroscope Parallax
  let targetX = 0;
  let targetY = 0;
  const heroParallax = document.getElementById('hero-parallax');

  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma !== null && e.beta !== null) {
      targetX = Math.max(-1, Math.min(1, e.gamma / 30));
      targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    }
  });

  const clock = new THREE.Clock();

  function animate3D() {
    requestAnimationFrame(animate3D);
    const elapsed = clock.getElapsedTime();

    sculptureGroup.rotation.y += 0.004;
    sculptureGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.15 + targetY * 0.35;
    sculptureGroup.rotation.z = targetX * 0.25;

    innerRing.rotation.y -= 0.008;
    haloRing.rotation.z += 0.005;

    sculptureGroup.position.y = Math.sin(elapsed * 1.1) * 0.14;

    particles.rotation.y = elapsed * 0.03 + targetX * 0.1;
    particles.position.y = Math.sin(elapsed * 0.4) * 0.2;

    if (heroParallax) {
      heroParallax.style.transform = `rotateY(${targetX * 5}deg) rotateX(${-targetY * 5}deg)`;
    }

    renderer.render(scene, camera);
  }

  animate3D();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

/* =========================================================
   2. FEATURED INFINITE AUTO-SCROLL & MANUAL DRAG SLIDER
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
