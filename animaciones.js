document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.querySelector('.confetti');
  if (!overlay) return;

  const count = 14;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 30}%`;
    star.style.animationDelay = `${Math.random() * 8}s`;
    star.style.animationDuration = `${1.3 + Math.random() * 1.2}s`;
    star.style.opacity = `${0.4 + Math.random() * 0.6}`;
    star.style.transform = `rotate(${20 + Math.random() * 30}deg)`;
    overlay.appendChild(star);
  }
});
