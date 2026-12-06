// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Registration form demo interaction
const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

if (registrationForm && formMessage) {
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!registrationForm.checkValidity()) {
      registrationForm.reportValidity();
      return;
    }

    const memberName = registrationForm.elements.fullName.value.trim();
    formMessage.textContent = `Thank you, ${memberName}! Your demo registration has been completed.`;
    registrationForm.reset();
  });
}
