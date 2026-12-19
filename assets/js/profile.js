// Only local Jekyll previews have a layout switcher.
const switcher = document.querySelector('.designs');
if (switcher) {
  const selected = document.documentElement.dataset.design;
  switcher.querySelector('[href="?design=' + selected + '"]').setAttribute('aria-current', 'true');
  switcher.querySelector('button').onclick = () => switcher.remove();
  for (const link of document.links) {
    if (link.closest('.designs')) {
      link.onclick = () => { link.hash = location.hash; };
    } else if (link.origin === location.origin && link.pathname.endsWith('/')) {
      link.search = '?design=' + selected;
    }
  }
}

for (const modal of document.querySelectorAll('dialog')) {
  modal.querySelector('.close').onclick = () => modal.close();
  modal.onclick = event => { if (event.target === modal) modal.close(); };
}

const video = document.querySelector('#video');
if (video?.showModal) {
  const frame = video.querySelector('iframe');
  document.querySelector('.watch').onclick = event => {
    event.preventDefault();
    frame.src = 'https://www.youtube-nocookie.com/embed/' + event.currentTarget.dataset.video + '?autoplay=1';
    video.showModal();
  };
  video.onclose = () => frame.removeAttribute('src');
}

const zoom = document.querySelector('#zoom');
if (zoom?.showModal) {
  for (const link of document.querySelectorAll('.figure')) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const image = zoom.querySelector('img');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      zoom.showModal();
    };
  }
}
