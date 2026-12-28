// Opening a panel closes the others. Each one has its own link, such as suveena.com/#reading.
{
  const panels = [...document.querySelectorAll('.panel')];
  const stacked = matchMedia('(max-width: 820px)');

  const open = (target) => panels.forEach((panel) => {
    const on = panel === target;
    panel.classList.toggle('open', on);
    panel.querySelector('button').setAttribute('aria-expanded', on);
  });

  const fromLink = () => panels.find((panel) => '#' + panel.id === location.hash);

  panels.forEach((panel) => panel.querySelector('button').addEventListener('click', () => {
    const closing = stacked.matches && panel.classList.contains('open');
    open(closing ? null : panel);
    if (!closing) history.replaceState(null, '', '#' + panel.id);
  }));

  addEventListener('hashchange', () => { if (fromLink()) open(fromLink()); });
  open(fromLink() || document.getElementById('cookbook-club'));
}
