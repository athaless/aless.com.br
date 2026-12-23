const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit'
});
function updateTime() {
  clock.textContent = format.format(new Date());
}
updateTime();
setInterval(updateTime, 10000);

const theme = document.querySelector('#theme');
theme.onclick = () => {
  const dark = document.body.classList.toggle('dark');
  theme.innerHTML = dark
    ? '<span aria-hidden="true">☀</span> Tema claro'
    : '<span aria-hidden="true">☾</span> Tema escuro';
};

const dialog = document.querySelector('dialog');
const side = location.protocol === 'file:' ? '../aless-side-b/side-b/' : '/side-b/';
function loadArt(root) {
  for (const img of root.querySelectorAll('[data-side]')) {
    img.onerror = () => img.remove();
    img.src = side + img.dataset.side;
  }
}
loadArt(document);
const content = document.querySelector('#content');
function openPanel(id, title) {
  document.querySelector('#title').textContent = title;
  content.replaceChildren(document.getElementById(id).content.cloneNode(true));
  loadArt(content);
  resetLook();
  dialog.showModal();
  dialog.scrollTop = 0;
}
for (const button of document.querySelectorAll('[data-panel]')) {
  button.onclick = () => openPanel(button.dataset.panel,
    [...button.childNodes].find(node => node.nodeType === 3 && node.textContent.trim()).textContent.trim());
}
document.querySelector('#disc').onclick = () => openPanel('album', 'Já ouviu meu disco?');
document.querySelector('#brand').onclick = () => {
  openPanel('lado-b', 'Mago Magrão');
  content.querySelector('a').href = side + 'index.html';
};
content.onclick = async event => {
  if (event.target.id !== 'copy') return;
  const email = content.querySelector('#email');
  try {
    await navigator.clipboard.writeText(email.textContent);
    event.target.textContent = 'E-mail copiado';
  } catch {
    window.getSelection().selectAllChildren(email);
    event.target.textContent = 'Selecionei o e-mail para copiar';
  }
};
dialog.onclose = () => content.replaceChildren();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};

const portrait = document.querySelector('.portrait');
const motion = matchMedia('(prefers-reduced-motion:no-preference)');
function resetLook() {
  delete portrait.dataset.look;
  delete portrait.dataset.vertical;
}
document.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse' || dialog.open) return;
  const rect = portrait.getBoundingClientRect();
  // O centro do olhar acompanha o recorte da foto, inclusive em telas largas.
  const size = Math.max(rect.width, rect.height);
  const dx = event.clientX - (rect.left + rect.width / 2);
  const dy = event.clientY - (rect.top + rect.height / 2 - size * .117);
  const x = Math.abs(dx) < size * .13 ? 'center' : dx < 0 ? 'left' : 'right';
  const y = Math.abs(dy) < size * .10 ? 'center' : dy < 0 ? 'up' : 'down';
  if (portrait.dataset.look !== x) portrait.dataset.look = x;
  if (portrait.dataset.vertical !== y) portrait.dataset.vertical = y;
});
document.documentElement.addEventListener('pointerleave', resetLook);
window.addEventListener('blur', resetLook);
// Alinha a máscara dos olhos à foto quadrada ampliada por object-fit: cover.
new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  portrait.style.setProperty('--photo-size', Math.max(width, height) + 'px');
  resetLook();
}).observe(portrait);
dialog.addEventListener('close', resetLook);
motion.addEventListener('change', resetLook);
