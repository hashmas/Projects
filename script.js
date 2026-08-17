const root = document.documentElement;
const cursorGlow = document.querySelector('.cursor-glow');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('pointermove', (event) => {
  root.style.setProperty('--mx', `${event.clientX}px`);
  root.style.setProperty('--my', `${event.clientY}px`);
});

navToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
  });
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
revealItems.forEach((item) => observer.observe(item));

const counters = document.querySelectorAll('.counter');
counters.forEach((counter) => {
  const target = Number(counter.getAttribute('data-target'));
  let start = 0;
  const duration = 1400;
  const startTime = performance.now();
  const tick = (time) => {
    const progress = Math.min((time - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

document.getElementById('calculateBtn')?.addEventListener('click', () => {
  const height = Number(document.getElementById('height').value) / 100;
  const weight = Number(document.getElementById('weight').value);
  const result = document.getElementById('bmiResult');
  if (!height || !weight) {
    result.textContent = 'Please enter both values.';
    return;
  }
  const bmi = (weight / (height * height)).toFixed(1);
  result.textContent = `BMI: ${bmi}`;
});

const sliderRange = document.querySelector('.slider-range');
const sliderHandle = document.querySelector('.slider-handle');
const afterImage = document.querySelector('.slider-image.after');
if (sliderRange && sliderHandle && afterImage) {
  sliderRange.addEventListener('input', (event) => {
    const value = event.target.value;
    sliderHandle.style.left = `${value}%`;
    afterImage.style.clipPath = `inset(0 0 0 ${value}%)`;
  });
}
