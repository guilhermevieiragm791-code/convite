const intro = document.getElementById('intro');
const site = document.getElementById('site');
const openButton = document.getElementById('openInvite');
const bootStatus = document.getElementById('bootStatus');

document.body.classList.add('locked');
openButton.addEventListener('click', () => {
  bootStatus.textContent = 'ABRINDO SEU CONVITE...';
  openButton.disabled = true;
  openButton.textContent = 'ACESSANDO...';
  setTimeout(() => {
    intro.classList.add('hide');
    site.classList.add('show');
    site.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
  }, 550);
});
// Contagem regressiva para 12 de janeiro de 2027, às 19h (horário local).
const eventDate = new Date(2027, 0, 12, 19, 0, 0);
const pad = value => String(value).padStart(2, '0');
function updateCountdown() {
  const diff = eventDate.getTime() - Date.now();
  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    document.getElementById('countdownNote').textContent = 'CHEGOU A HORA DE COMEMORAR!';
    return;
  }
  document.getElementById('days').textContent = Math.floor(diff / 86400000);
  document.getElementById('hours').textContent = pad(Math.floor(diff / 3600000) % 24);
  document.getElementById('minutes').textContent = pad(Math.floor(diff / 60000) % 60);
  document.getElementById('seconds').textContent = pad(Math.floor(diff / 1000) % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

