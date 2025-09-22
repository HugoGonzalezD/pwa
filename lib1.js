// lib1.js - lógica principal de la UI
document.addEventListener('DOMContentLoaded', function () {
  const msg = document.getElementById('msg');
  if (msg) msg.textContent = 'PWA cargada correctamente';

  // Mostrar estado de conexión al cargar
  updateOnlineStatus();
});

function updateOnlineStatus() {
  showTempStatus(navigator.onLine ? 'En línea' : 'Sin conexión');
}

window.addEventListener('online',  () => showTempStatus('En línea'));
window.addEventListener('offline', () => showTempStatus('Sin conexión'));

function showTempStatus(text) {
  let el = document.getElementById('status-temp');
  if (!el) {
    el = document.createElement('div');
    el.id = 'status-temp';
    el.style.position = 'fixed';
    el.style.bottom = '16px';
    el.style.left = '16px';
    el.style.padding = '8px 12px';
    el.style.borderRadius = '6px';
    el.style.background = 'rgba(0,0,0,0.7)';
    el.style.color = '#fff';
    el.style.zIndex = 9999;
    document.body.appendChild(el);
  }
  el.textContent = text;
  setTimeout(() => { if (el) el.remove(); }, 2500);
}
