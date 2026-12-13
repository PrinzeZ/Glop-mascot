const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('.copy-policy')?.addEventListener('click', async (event) => {
  const text = 'Glop is an original mascot character credited to Ibraheem Mohammed Basheer. Please contact the creator for permission before commercial use, redistribution, or derivative branding. The FOSS logo and third-party contributions are separately owned or controlled.';
  const button = event.currentTarget;
  try { await navigator.clipboard.writeText(text); button.textContent = 'Copied ✓'; }
  catch { button.textContent = 'Copy unavailable'; }
});
