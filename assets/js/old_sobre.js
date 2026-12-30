  const intro = document.getElementById('intro');
  const sobre = document.getElementById('sobre');
  let abierto = false;

  function abrir() {
    if (abierto) return;
    abierto = true;
    // if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    //   document.body.classList.remove('bloqueado');
    //   intro.remove();
    //   return;
    // }
    sobre.classList.add('abierto');                       // solapa + carta
    setTimeout(() => sobre.classList.add('zoom'), 1500);  // zoom
    setTimeout(() => intro.classList.add('fuera'), 1900); // fundido
    setTimeout(() => {
      document.body.classList.remove('bloqueado');
      intro.remove();
    }, 2800);
  }

  sobre.addEventListener('click', abrir);
  sobre.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') abrir();
  });