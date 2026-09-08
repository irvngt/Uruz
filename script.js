const DESTINATIONS = [
  "hola@productorauruz.com",
  "mkt@productorauruz.com",
  "production@productorauruz.com",
];

const form = document.getElementById("hire-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");
const servicesError = document.getElementById("services-error");

function setStatus(message, type) {
  statusEl.hidden = !message;
  statusEl.textContent = message;
  statusEl.className = `form-status ${type || ""}`.trim();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setStatus("", "");
  servicesError.hidden = true;

  const services = [...form.querySelectorAll('input[name="servicios"]:checked')].map(
    (input) => input.value
  );

  if (!form.reportValidity()) return;

  if (!services.length) {
    servicesError.hidden = false;
    return;
  }

  if (form._honey.value) return;

  const payload = {
    _subject: "Nueva solicitud de contratación — URUZ",
    _template: "table",
    _captcha: "false",
    _cc: DESTINATIONS.slice(1).join(","),
    nombre: form.nombre.value.trim(),
    empresa: form.empresa.value.trim(),
    correo: form.correo.value.trim(),
    telefono: form.telefono.value.trim(),
    giro: form.giro.value,
    servicios: services.join(", "),
    proyecto: form.proyecto.value.trim() || "(sin detalle)",
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${DESTINATIONS[0]}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === "false") {
      throw new Error(data.message || "No se pudo enviar el formulario");
    }

    form.reset();
    setStatus("Listo. Recibimos tu solicitud y el equipo te contactará en menos de 24 horas.", "ok");
  } catch {
    setStatus(
      "No se pudo enviar ahora. Escríbenos a hola@productorauruz.com, mkt@productorauruz.com o production@productorauruz.com.",
      "err"
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Quiero contratar";
  }
});
