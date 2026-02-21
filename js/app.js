(function () {
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');
  const animationContainer = document.getElementById('animation-container');

  const ANIMATION_TYPES = ['confetti', 'partyPopper', 'glowingBurst'];
  let animationTimeout = null;

  function clearAnimation() {
    if (!animationContainer) return;
    animationContainer.innerHTML = '';
    // Clean up any animation styles
    const stylesToRemove = ['confetti-style', 'party-popper-style'];
    stylesToRemove.forEach(id => {
      const style = document.getElementById(id);
      if (style) style.remove();
    });
    if (animationTimeout) {
      clearTimeout(animationTimeout);
      animationTimeout = null;
    }
  }

  function runAnimation(type) {
    clearAnimation();
    if (type === 'confetti') runConfetti();
    else if (type === 'partyPopper') runPartyPopper();
    else if (type === 'glowingBurst') runGlowingBurst();
  }

  function runConfetti() {
    const colors = ['#e94560', '#4ade80', '#60a5fa', '#fbbf24', '#a78bfa'];
    const count = 80;
    for (let i = 0; i < count; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-20px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animation = 'confetti-fall ' + (1.5 + Math.random()) + 's ease-out forwards';
      confetti.style.setProperty('--dx', (Math.random() - 0.5) * 200 + 'px');
      animationContainer.appendChild(confetti);
    }
    const style = document.createElement('style');
    style.id = 'confetti-style';
    style.textContent = `
      @keyframes confetti-fall {
        to {
          transform: translate(var(--dx, 0), 100vh) rotate(720deg);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    animationTimeout = setTimeout(clearAnimation, 2500);
  }

  function runPartyPopper() {
    const colors = ['#e94560', '#4ade80', '#60a5fa', '#fbbf24'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const count = 60;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const vel = 150 + Math.random() * 200;
      const particle = document.createElement('div');
      particle.className = 'confetti';
      const size = 8 + Math.random() * 8;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = centerX + 'px';
      particle.style.top = centerY + 'px';
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      particle.style.setProperty('--tx', Math.cos(angle) * vel + 'px');
      particle.style.setProperty('--ty', Math.sin(angle) * vel + 'px');
      particle.style.animation = 'party-popper 1.2s ease-out forwards';
      animationContainer.appendChild(particle);
    }
    let style = document.getElementById('party-popper-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'party-popper-style';
      style.textContent = `
        @keyframes party-popper {
          to {
            transform: translate(var(--tx), var(--ty));
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
    animationTimeout = setTimeout(clearAnimation, 1300);
  }

  function runGlowingBurst() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const burst = document.createElement('div');
    burst.className = 'glow-burst';
    burst.style.left = centerX + 'px';
    burst.style.top = centerY + 'px';
    burst.style.transform = 'translate(-50%, -50%)';
    animationContainer.appendChild(burst);
    animationTimeout = setTimeout(clearAnimation, 1200);
  }

  function getRandomAnimation() {
    return ANIMATION_TYPES[Math.floor(Math.random() * ANIMATION_TYPES.length)];
  }

  greetBtn.addEventListener('click', function () {
    const name = nameInput.value.trim();
    greetingOutput.textContent = name ? 'Hello ' + name : 'Hello';
    runAnimation(getRandomAnimation());
  });

  nameInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') greetBtn.click();
  });
})();
