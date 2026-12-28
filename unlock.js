// Opens a page whose contents are stored encrypted. The password never leaves the browser.
{
  const lock = JSON.parse(document.getElementById('locked').textContent);
  const form = document.getElementById('unlock');
  const field = form.querySelector('input');
  const note = document.getElementById('unlock-note');
  const bytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  const decrypt = (key, box) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.data));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    note.textContent = 'Checking…';
    try {
      const words = new TextEncoder().encode(field.value.trim().toLowerCase().replace(/\s+/g, ' '));
      const secret = await crypto.subtle.importKey('raw', words, 'PBKDF2', false, ['deriveKey']);
      const outer = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(lock.salt), iterations: lock.rounds },
        secret, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const inner = await crypto.subtle.importKey('raw', await decrypt(outer, lock.key), 'AES-GCM', false, ['decrypt']);
      const page = document.getElementById('inside');
      page.innerHTML = new TextDecoder().decode(await decrypt(inner, lock.page));
      document.getElementById('door').remove();
      page.hidden = false;
      page.querySelector('h1').focus();
      scrollTo(0, 0);
    } catch {
      note.textContent = 'Not quite. Try again?';
      field.select();
    }
  });
}
