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
function openPanel(id, title) {
  document.querySelector('#title').textContent = title;
  const template = document.getElementById(id);
  document.querySelector('#content').replaceChildren(template.content.cloneNode(true));
  dialog.showModal();
}
for (const button of document.querySelectorAll('[data-panel]')) {
  button.onclick = () => openPanel(button.dataset.panel,
    button.querySelector('small')?.textContent || button.textContent);
}
document.querySelector('#disc').onclick = () => {
  openPanel('lado-b', 'Mago Magrão');
  const link = dialog.querySelector('a');
  if (location.protocol === 'file:') {
    link.href = '../aless-side-b/side-b/index.html';
  }
};
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};
