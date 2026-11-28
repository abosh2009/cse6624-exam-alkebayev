// CSE6624 | Abilkhair Alkebayev | 93 | niche-2

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// returns an error text or "" if the field is ok
function checkField(field) {
  const value = field.value.trim();
  const minLength = Number(field.dataset.minLength || 0);   // from data-min-length="10"

  if (field.hasAttribute("required") && value === "") {
    return field.tagName === "SELECT" ? "Please choose an option." : "This field is required.";
  }
  if (field.type === "email" && value !== "" && !EMAIL_PATTERN.test(value)) {
    return "Enter a valid email, for example name@stud.satbayev.university.";
  }
  if (value !== "" && value.length < minLength) {
    return "Please write at least " + minLength + " characters (now " + value.length + ").";
  }
  return "";
}

function showFieldError(field, message) {
  const errorBox = document.getElementById(field.id + "Error");
  field.classList.toggle("is-invalid", message !== "");
  field.setAttribute("aria-invalid", message !== "");
  if (errorBox) errorBox.textContent = message;
}

// form check on submit
function setupForm(formId, statusId, makeSuccessMessage) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);
  if (!form || !status) return;

  const fields = form.querySelectorAll("input, select, textarea");

  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) showFieldError(field, checkField(field));
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let firstWrongField = null;

    fields.forEach(function (field) {
      const message = checkField(field);
      showFieldError(field, message);
      if (message !== "" && firstWrongField === null) firstWrongField = field;
    });

    if (firstWrongField !== null) {
      status.textContent = "Please fix the fields marked in red.";
      status.className = "fc-form-status is-error";
      firstWrongField.focus();
      return;
    }

    status.textContent = makeSuccessMessage();
    status.className = "fc-form-status is-ok";
    form.reset();
  });
}

setupForm("fcJoinForm", "fcJoinStatus", function () {
  const institute = document.getElementById("fcInstitute");
  return "Thanks, " + document.getElementById("fcName").value.trim() + " (" +
    institute.options[institute.selectedIndex].text + ")! Bring your student card to Monday's session.";
});

setupForm("fcContactForm", "fcContactStatus", function () {
  return "Message sent! A coach will reply to " + document.getElementById("fcCEmail").value.trim() + " within a day.";
});
