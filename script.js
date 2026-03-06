const box = document.getElementById('box');

let rotateX = -20;
let rotateY = 30;
let isDragging = false;
let lastX = 0;
let lastY = 0;

function applyRotation() {
  box.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

// Mouse events
box.addEventListener('mousedown', (e) => {
  isDragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  rotateY += dx * 0.5;
  rotateX -= dy * 0.5;
  lastX = e.clientX;
  lastY = e.clientY;
  applyRotation();
});

document.addEventListener('mouseup', () => {
  isDragging = false;
});

// Touch events
box.addEventListener('touchstart', (e) => {
  isDragging = true;
  lastX = e.touches[0].clientX;
  lastY = e.touches[0].clientY;
  e.preventDefault();
}, { passive: false });

document.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  const dx = e.touches[0].clientX - lastX;
  const dy = e.touches[0].clientY - lastY;
  rotateY += dx * 0.5;
  rotateX -= dy * 0.5;
  lastX = e.touches[0].clientX;
  lastY = e.touches[0].clientY;
  applyRotation();
  e.preventDefault();
}, { passive: false });

document.addEventListener('touchend', () => {
  isDragging = false;
});

// Initial position
applyRotation();
