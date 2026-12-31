const copy = document.querySelector('#copy');
copy.addEventListener('click', async () => {
  const citation = document.querySelector('#bibtex code');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copy.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = 'Text selected';
  }
  setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.intersectionRatio >= 0.55) {
        if (!video.dataset.started) {
          video.dataset.started = 'true';
          video.play().catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
        delete video.dataset.started;
      }
    }
  }, { threshold: 0.55 });
  document.querySelectorAll('#demos video').forEach(video => observer.observe(video));
}