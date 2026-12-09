const formulari = document.querySelector('#formulari-inscripcio');
const nom = document.querySelector('#nom');
const confirmacio = document.querySelector('#confirmacio');

formulari.addEventListener('input', () => {
  nom.setCustomValidity('');
  confirmacio.textContent = '';
});

formulari.addEventListener('submit', (event) => {
  event.preventDefault();
  const nomNet = nom.value.trim();
  if (!nomNet) {
    nom.setCustomValidity('Escriu el teu nom.');
    nom.reportValidity();
    return;
  }
  formulari.reset();
  confirmacio.textContent = 'Gràcies, ' + nomNet + '! La inscripció s’ha confirmat.';
});
