(function () {
  'use strict';

  const form = document.getElementById('greet-form');
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');
  const animationContainer = document.getElementById('animation-container');

  const ANIMATIONS = ['confetti', 'partyPopper', 'glowingBurst'];
  let activeAnimationId = null;
  let animationTimeout = null;

  function clearAllAnimations() {
    if (activeAnimationId) {
      cancelAnimationFrame(activeAnimationId);
      activeAnimationId = null;
    }
    if (animationTimeout) {
      clearTimeout(animationTimeout);
      animationTimeout = null;
    }
    animationContainer.innerHTML = '';
  }

  function runRandomAnimation() {
    clearAllAnimations();
    const anim = ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
    switch (anim) {
      case 'confetti':
        runConfetti();
        break;
      case 'partyPopper':
        runPartyPopper();
        break;
      case 'glowingBurst':
        runGlowingBurst();
        break;
    }
  }

  function runConfetti() {
    const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
    const count = 80;
    const pieces = [];
    const w = window.innerWidth;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'particle confetti-piece';
      const startX = Math.random() * w;
      el.style.left = startX + 'px';
      el.style.top = '-20px';
      el.dataset.x = startX;
      el.dataset.y = -20;
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      el.dataset.vx = (Math.random() - 0.5) * 4;
      el.dataset.vy = 2 + Math.random() * 4;
      el.dataset.rot = (Math.random() - 0.5) * 20;
      animationContainer.appendChild(el);
      pieces.push(el);
    }

    const start = performance.now();
    const duration = 2500;

    function tick(now) {
      const elapsed = now - start;
      if (elapsed >= duration) {
        clearAllAnimations();
        return;
      }
      pieces.forEach((el) => {
        const vx = parseFloat(el.dataset.vx);
        const vy = parseFloat(el.dataset.vy);
        const rot = parseFloat(el.dataset.rot);
        let x = parseFloat(el.dataset.x);
        let y = parseFloat(el.dataset.y);
        const rotVal = parseFloat(el.dataset.rotVal || 0);
        y += vy + 0.15;
        x += vx;
        el.dataset.x = x;
        el.dataset.y = y;
        el.dataset.rotVal = rotVal + rot;
        el.style.top = y + 'px';
        el.style.left = x + 'px';
        el.style.transform = `rotate(${rotVal + rot}deg)`;
        el.style.opacity = Math.max(0, 1 - elapsed / duration);
      });
      activeAnimationId = requestAnimationFrame(tick);
    }
    activeAnimationId = requestAnimationFrame(tick);
  }

  function runPartyPopper() {
    const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const count = 60;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'particle popper-stream';
      el.style.left = centerX + 'px';
      el.style.top = centerY + 'px';
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const speed = 8 + Math.random() * 12;
      el.dataset.vx = Math.cos(angle) * speed;
      el.dataset.vy = Math.sin(angle) * speed;
      el.dataset.x = centerX;
      el.dataset.y = centerY;
      animationContainer.appendChild(el);
    }

    const particles = animationContainer.querySelectorAll('.popper-stream');
    const start = performance.now();
    const duration = 1800;

    function tick(now) {
      const elapsed = now - start;
      if (elapsed >= duration) {
        clearAllAnimations();
        return;
      }
      particles.forEach((el) => {
        const vx = parseFloat(el.dataset.vx);
        const vy = parseFloat(el.dataset.vy);
        let x = parseFloat(el.dataset.x);
        let y = parseFloat(el.dataset.y);
        x += vx * 0.5;
        y += vy * 0.5;
        el.dataset.x = x;
        el.dataset.y = y;
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        el.style.opacity = Math.max(0, 1 - elapsed / duration);
      });
      activeAnimationId = requestAnimationFrame(tick);
    }
    activeAnimationId = requestAnimationFrame(tick);
  }

  function runGlowingBurst() {
    const colors = ['#7c3aed', '#ec4899', '#3b82f6'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < 5; i++) {
      const el = document.createElement('div');
      el.className = 'glow-burst';
      el.style.position = 'absolute';
      el.style.left = centerX + 'px';
      el.style.top = centerY + 'px';
      el.style.width = '0';
      el.style.height = '0';
      el.style.background = `radial-gradient(circle, ${colors[i % colors.length]}50, transparent 70%)`;
      el.style.transform = 'translate(-50%, -50%)';
      animationContainer.appendChild(el);
    }

    const bursts = animationContainer.querySelectorAll('.glow-burst');
    const start = performance.now();
    const duration = 2000;

    function tick(now) {
      const elapsed = now - start;
      if (elapsed >= duration) {
        clearAllAnimations();
        return;
      }
      const progress = elapsed / duration;
      const size = Math.min(progress * 600, 600);
      const opacity = Math.max(0, 1 - progress * 1.2);
      bursts.forEach((el, i) => {
        const s = size + i * 40;
        el.style.width = s + 'px';
        el.style.height = s + 'px';
        el.style.opacity = opacity;
      });
      activeAnimationId = requestAnimationFrame(tick);
    }
    activeAnimationId = requestAnimationFrame(tick);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const displayName = name || 'there';

    greetingOutput.textContent = `Hello ${displayName}!`;
    greetingOutput.classList.add('visible');

    runRandomAnimation();
  });

  nameInput.addEventListener('input', () => {
    if (!greetingOutput.textContent) return;
    greetingOutput.classList.remove('visible');
  });
})();
