// Formulario de contacto - NetCore Solutions

function sendForm() {
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nombre || !email) {
    alert('Por favor, completa el nombre y el email.');
    return;
  }

  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);

  document.getElementById('nombre').value = '';
  document.getElementById('empresa').value = '';
  document.getElementById('email').value = '';
  document.getElementById('servicio').value = '';
  document.getElementById('mensaje').value = '';
}
