/* ./js/zoom.js of UFO-Timeline-Images for timeline-images.bauska.org */
document.querySelectorAll('.zoom-container').forEach(container => {
  const img = container.querySelector('.zoom-image');

  // Toggle zoom on click
  container.addEventListener('click', (e) => {
    container.classList.toggle('zoomed');
    updateOrigin(e, container, img);
  });

  // Pan around while zoomed in
  container.addEventListener('mousemove', (e) => {
    if (!container.classList.contains('zoomed')) return;
    updateOrigin(e, container, img);
  });

  // Optional: Reset zoom if mouse leaves the container
  container.addEventListener('mouseleave', () => {
    container.classList.remove('zoomed');
  });
});

function updateOrigin(e, container, img) {
  const rect = container.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  img.style.transformOrigin = `${x}% ${y}%`;
}

