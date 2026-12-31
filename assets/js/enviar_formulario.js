document.addEventListener("DOMContentLoaded", () => {
  //const form = document.querySelector("form");
  const form = document.getElementById("formulario-boda");
  const scriptURL = "https://script.google.com/macros/s/AKfycbxLv6laSmw9aFPbhgkhzSW2kGfNcHrESNS4rKBaR4YXvj7ZfGi28bEfrQ5UPazQKMN5/exec";
  const asistenciaSi = form.querySelector("#asiste-si");
  const asistenciaNo = form.querySelector("#asiste-no");
  const nombreInvitado = form.querySelector("#inv-nombre");
  const campos = [...form.querySelectorAll("input, select, textarea")];
  const deshabilitadosOriginales = new Map(
    campos.map((campo) => [campo, campo.disabled])
  );

  const actualizarEstadoAsistencia = () => {
    const sinRespuesta = !asistenciaSi.checked && !asistenciaNo.checked;
    const declina = asistenciaNo.checked;
    form.classList.toggle("rsvp-form--sin-respuesta", sinRespuesta);
    form.classList.toggle("rsvp-form--no-asiste", declina);

    campos.forEach((campo) => {
      if (campo === asistenciaSi || campo === asistenciaNo || campo === nombreInvitado) {
        return;
      }

      campo.disabled = declina || deshabilitadosOriginales.get(campo);
    });
  };

  form.addEventListener("change", (event) => {
    if (event.target === asistenciaSi || event.target === asistenciaNo) {
      actualizarEstadoAsistencia();
    }
  });
  actualizarEstadoAsistencia();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Deshabilitar botón para evitar dobles envíos accidentales
    const btnSubmit = form.querySelector('button[type="submit"]');
    const textoOriginal = btnSubmit ? btnSubmit.textContent : "";
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.textContent = "Enviando...";
    }

    const formData = new FormData(form);

    fetch(scriptURL, {
      method: "POST",
      body: formData,
      mode: "no-cors" // Evita bloqueos de CORS en el navegador
    })
    .then(() => {
      alert("¡Confirmación enviada con éxito!");
      form.reset();
      actualizarEstadoAsistencia();
    })
    .catch((error) => {
      console.error("Error al enviar:", error);
      alert("Hubo un problema al enviar tus datos. Por favor, inténtalo de nuevo.");
    })
    .finally(() => {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.textContent = textoOriginal;
      }
    });
  });
});
