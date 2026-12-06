"use strict";

/* =========================
   FAQ ACCORDION
   Keep at most one item open.
   Native details/summary handles keyboard interaction.
   ========================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) {
      return;
    }

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });
});

/* =========================
   CONTACT FORM
   Demo validation only: no network requests or storage.
   ========================= */

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const fields = [nameInput, emailInput, messageInput];

let validationStarted = false;

/* Custom validation replaces browser pop-ups when JS is available. */
form.noValidate = true;

function getErrorMessage(field) {
  const value = field.value.trim();

  if (value === "") {
    const labels = {
      name: "Please enter your name.",
      email: "Please enter your email address.",
      message: "Please enter a message."
    };

    return labels[field.id];
  }

  if (field === nameInput && value.length < 2) {
    return "Your name must contain at least 2 characters.";
  }

  if (field === emailInput && field.validity.typeMismatch) {
    return "Please enter a valid email address, such as name@example.com.";
  }

  if (field === messageInput && value.length < 10) {
    return "Your message must contain at least 10 characters.";
  }

  if (field.maxLength > 0 && value.length > field.maxLength) {
    return `Please use no more than ${field.maxLength} characters.`;
  }

  return "";
}

function validateField(field) {
  const errorElement = document.querySelector(`#${field.id}-error`);
  const errorMessage = getErrorMessage(field);

  errorElement.textContent = errorMessage;

  if (errorMessage) {
    field.setAttribute("aria-invalid", "true");
    return false;
  }

  field.removeAttribute("aria-invalid");
  return true;
}

function clearStatus() {
  formStatus.textContent = "";
  formStatus.classList.remove("is-error");
}

fields.forEach((field) => {
  field.addEventListener("input", () => {
    clearStatus();

    if (validationStarted || field.hasAttribute("aria-invalid")) {
      validateField(field);
    }
  });

  field.addEventListener("blur", () => {
    if (field.value.length > 0 || validationStarted) {
      validateField(field);
    }
  });
});

form.addEventListener("reset", () => {
  validationStarted = false;

  fields.forEach((field) => {
    field.removeAttribute("aria-invalid");
    document.querySelector(`#${field.id}-error`).textContent = "";
  });

  clearStatus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  validationStarted = true;

  /* Remove accidental spaces before validation. */
  fields.forEach((field) => {
    field.value = field.value.trim();
  });

  const invalidFields = fields.filter((field) => {
    return !validateField(field);
  });

  if (invalidFields.length > 0) {
    formStatus.classList.add("is-error");

    formStatus.textContent =
      `Please correct ${invalidFields.length} ` +
      `${invalidFields.length === 1 ? "field" : "fields"} before continuing.`;

    invalidFields[0].focus();
    return;
  }

  formStatus.classList.remove("is-error");

  formStatus.textContent =
    "Your details passed validation. This is a demonstration only: " +
    "your message has not been sent or stored.";

  /*
    Keep the entered details visible so the user can review them.
    A production website would need a secure server-side endpoint.
  */
});

/* Prevent accidental form submission if JavaScript is unavailable. */