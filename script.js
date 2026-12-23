// Underline the menu item for the section on screen
const links = document.querySelectorAll('nav a');
const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('section').forEach(s => watcher.observe(s));
