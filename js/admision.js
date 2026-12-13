document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('admissionForm');
  const errorSummary = document.getElementById('formErrorSummary');
  const errorSummaryList = document.getElementById('formErrorList');
  const successAlert = document.getElementById('formSuccessAlert');
  const successDetails = document.getElementById('formSuccessDetails');
  const messageField = document.getElementById('mensaje');
  const charCounter = document.getElementById('mensajeCounter');

  if (!form) return;

  const validators = {
    nombreCompleto: (value) => {
      const clean = value.trim();
      if (!clean) return 'Ingresa tus nombres y apellidos completos.';
      if (clean.length < 3) return 'El nombre debe tener al menos 3 caracteres.';
      return '';
    },
    correo: (value) => {
      const clean = value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!clean) return 'Ingresa un correo electrónico de contacto.';
      if (!emailRegex.test(clean)) return 'Ingresa un correo válido (ejemplo: nombre@correo.com).';
      return '';
    },
    telefono: (value) => {
      const digits = value.replace(/\D/g, '');
      if (!value.trim()) return 'Ingresa tu número de celular o teléfono.';
      if (digits.length < 9 || digits.length > 12) {
        return 'El número debe contener entre 9 y 12 dígitos.';
      }
      return '';
    },
    modalidad: (value) => {
      if (!value) return 'Selecciona una modalidad de estudio.';
      return '';
    },
    tipoPostulacion: (value) => {
      if (!value) return 'Selecciona una vía de postulación.';
      return '';
    },
    aceptaPolitica: (checked) => {
      if (!checked) return 'Debes autorizar el tratamiento de tus datos para continuar.';
      return '';
    }
  };

  const getFieldValue = (field) => (
    field.type === 'checkbox' ? field.checked : field.value
  );

  const validateField = (field) => {
    const validator = validators[field.id];
    if (!validator) return '';

    const errorMessage = validator(getFieldValue(field));
    const feedbackEl = document.getElementById(`${field.id}Error`);

    if (errorMessage) {
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
      field.setAttribute('aria-invalid', 'true');
      if (feedbackEl) feedbackEl.textContent = errorMessage;
    } else {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
      field.setAttribute('aria-invalid', 'false');
      if (feedbackEl) feedbackEl.textContent = '';
    }

    return errorMessage;
  };

  // Contador de caracteres mientras se escribe
  if (messageField && charCounter) {
    const maxLen = Number(messageField.getAttribute('maxlength')) || 400;
    const updateCounter = () => {
      const used = messageField.value.length;
      charCounter.textContent = `${used} / ${maxLen} caracteres`;
    };
    messageField.addEventListener('input', updateCounter);
    updateCounter();
  }

  // Validación progresiva tras perder el foco o editar un campo inválido
  Object.keys(validators).forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    if (!field) return;

    const eventName = field.tagName === 'SELECT' || field.type === 'checkbox' ? 'change' : 'blur';
    field.addEventListener(eventName, () => validateField(field));

    if (field.type !== 'checkbox' && field.tagName !== 'SELECT') {
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = [];
    let firstInvalidField = null;

    Object.keys(validators).forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      if (!field) return;

      const message = validateField(field);
      if (message) {
        errors.push({ id: fieldId, message });
        if (!firstInvalidField) firstInvalidField = field;
      }
    });

    if (errors.length > 0) {
      if (successAlert) successAlert.classList.add('d-none');

      if (errorSummary && errorSummaryList) {
        errorSummaryList.innerHTML = '';
        errors.forEach((err) => {
          const li = document.createElement('li');
          const link = document.createElement('a');
          link.href = `#${err.id}`;
          link.textContent = err.message;
          link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(err.id);
            if (target) target.focus();
          });
          li.appendChild(link);
          errorSummaryList.appendChild(li);
        });
        errorSummary.classList.remove('d-none');
      }

      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    // Envio valido, ocultar errores y mostrar confirmación clara al usuario
    if (errorSummary) errorSummary.classList.add('d-none');

    const applicantName = document.getElementById('nombreCompleto').value.trim();
    const modality = document.getElementById('modalidad');
    const modalityText = modality.options[modality.selectedIndex].text;

    if (successAlert && successDetails) {
      successDetails.textContent = `${applicantName}, recibimos tu solicitud para la modalidad ${modalityText}. Un asesor de la Facultad de Ciencias Sociales se comunicará contigo en menos de 24 horas hábiles.`;
      successAlert.classList.remove('d-none');
      successAlert.focus();
    }

    form.reset();
    form.querySelectorAll('.is-valid').forEach((el) => {
      el.classList.remove('is-valid');
      el.removeAttribute('aria-invalid');
    });
    if (charCounter) {
      const maxLen = Number(messageField?.getAttribute('maxlength')) || 400;
      charCounter.textContent = `0 / ${maxLen} caracteres`;
    }
  });
});
