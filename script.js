const DESTINATIONS = [
  "hola@productorauruz.com",
  "mkt@productorauruz.com",
  "production@productorauruz.com",
];

const form = document.getElementById("hire-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");
const servicesError = document.getElementById("services-error");
const retryBtn = document.getElementById("retry-btn");
const servicesField = document.getElementById("services-field");
const DRAFT_KEY = "uruz-hire-draft";

function setStatus(message, type, html = false) {
  statusEl.hidden = !message;
  if (html) statusEl.innerHTML = message;
  else statusEl.textContent = message;
  statusEl.className = `form-status ${type || ""}`.trim();
}

function setFieldError(input, message) {
  const error = document.getElementById(`${input.name}-error`);
  if (!error) return;
  error.hidden = !message;
  error.textContent = message || "";
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (message) input.setAttribute("aria-describedby", error.id);
  else input.removeAttribute("aria-describedby");
}

function validateField(input) {
  if (!input.required) return true;
  if (!input.value.trim()) {
    setFieldError(input, "Completa este campo.");
    return false;
  }
  if (input.type === "email" && input.validity.typeMismatch) {
    setFieldError(input, "Escribe un correo como nombre@empresa.com.");
    return false;
  }
  setFieldError(input, "");
  return true;
}

function saveDraft() {
  const data = new FormData(form);
  const draft = Object.fromEntries([...data.entries()].filter(([key]) => key !== "_honey"));
  draft.servicios = [...form.querySelectorAll('input[name="servicios"]:checked')].map(
    (input) => input.value
  );
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

function restoreDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
    if (!draft) return;
    for (const [name, value] of Object.entries(draft)) {
      if (name === "servicios" && Array.isArray(value)) {
        form.querySelectorAll('input[name="servicios"]').forEach((input) => {
          input.checked = value.includes(input.value);
        });
        continue;
      }
      const input = form.elements[name];
      if (input && typeof input.value === "string") input.value = value;
    }
  } catch {
    sessionStorage.removeItem(DRAFT_KEY);
  }
}

function clearFieldErrors() {
  form.querySelectorAll("input, select, textarea").forEach((input) => setFieldError(input, ""));
  servicesError.hidden = true;
  servicesField.removeAttribute("aria-invalid");
}

async function submitForm() {
  setStatus("", "");
  retryBtn.hidden = true;
  clearFieldErrors();

  const services = [...form.querySelectorAll('input[name="servicios"]:checked')].map(
    (input) => input.value
  );

  if (!services.length) {
    servicesError.hidden = false;
    servicesField.setAttribute("aria-invalid", "true");
    form.querySelector('input[name="servicios"]').focus();
    return;
  }

  const invalidField = [...form.querySelectorAll("input[required], select[required]")]
    .find((input) => !validateField(input));
  if (invalidField) {
    invalidField.focus();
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

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${DESTINATIONS[0]}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === "false") {
      throw new Error(data.message || "No se pudo enviar el formulario");
    }

    form.reset();
    sessionStorage.removeItem(DRAFT_KEY);
    setStatus("Listo. Recibimos tu solicitud y el equipo te contactará en menos de 24 horas.", "ok");
  } catch (error) {
    const timedOut = error.name === "AbortError";
    if (timedOut) {
      setStatus(
        "La conexión tardó demasiado. Tu información sigue guardada; puedes intentarlo de nuevo.",
        "err"
      );
    } else {
      setStatus(
        'No se pudo enviar ahora. Tu información sigue guardada. Escríbenos a <a href="mailto:hola@productorauruz.com">hola@productorauruz.com</a>, <a href="mailto:mkt@productorauruz.com">mkt@productorauruz.com</a> o <a href="mailto:production@productorauruz.com">production@productorauruz.com</a>. ',
        "err",
        true
      );
    }
    retryBtn.hidden = false;
  } finally {
    window.clearTimeout(timeout);
    submitBtn.disabled = false;
    submitBtn.textContent = "Solicitar propuesta";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitForm();
});

form.addEventListener("input", saveDraft);
form.addEventListener("change", saveDraft);

form.querySelectorAll("input[required], select[required]").forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validateField(input);
  });
});

retryBtn.addEventListener("click", submitForm);

restoreDraft();
