const tabs = document.querySelectorAll(".toggle-btn");
const forms = document.querySelectorAll(".auth-form");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.target;

    tabs.forEach((button) => {
      const isActive = button === tab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    forms.forEach((form) => {
      form.classList.toggle("is-active", form.id === targetId);
    });
  });
});
