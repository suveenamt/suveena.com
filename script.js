// "write to me" opens in place. The other panels are plain links.
{
  const panel = document.getElementById('write-to-me');
  const button = panel.querySelector('button');
  const picture = button.querySelector('img');
  const open = (on) => {
    panel.classList.toggle('open', on);
    button.setAttribute('aria-expanded', on);
  };
  // The wax seal, as fractions of the envelope picture.
  const onSeal = (event) => {
    const box = picture.getBoundingClientRect();
    const x = event.clientX - box.left - box.width * .512;
    const y = event.clientY - box.top - box.height * .672;
    return event.detail > 0 && Math.hypot(x, y) < Math.max(22, box.width * .11);
  };
  button.addEventListener('click', (event) => {
    const isOpen = panel.classList.contains('open');
    if (isOpen && onSeal(event)) location.href = panel.dataset.seal;
    else open(!isOpen);
  });
  if (location.hash === '#write-to-me') open(true);
}
