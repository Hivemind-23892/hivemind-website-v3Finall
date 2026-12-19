// Hivemind Robotics contact form
// This form opens the visitor's email app with a pre-filled message.
// It does not send email automatically.
const TEAM_EMAIL = "dominichotchner@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Use the browser's built-in required-field and email validation.
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const senderEmail = String(data.get("email") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `Hivemind website inquiry: ${interest}`;
    const body = [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      `Interested in: ${interest}`,
      "",
      "Message:",
      message
    ].join("\n");

    const mailtoUrl =
      `mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (status) {
      status.textContent = "Opening your email app with your message…";
    }

    // A mailto link relies on the visitor having an email app/service configured.
    window.location.href = mailtoUrl;
  });
});
