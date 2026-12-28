// "write to me" opens in place. The other panels are plain links.
{
  const panel = document.getElementById('write-to-me');
  const button = panel.querySelector('button');
  const open = (on) => {
    panel.classList.toggle('open', on);
    button.setAttribute('aria-expanded', on);
  };
  button.addEventListener('click', () => open(!panel.classList.contains('open')));
  if (location.hash === '#write-to-me') open(true);
}
