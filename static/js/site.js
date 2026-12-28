const WAITLIST_ENDPOINT = "https://api.outsetapp.com/waitlist";

const setUpMenu = () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
};

const setUpWaitlistDialog = () => {
  const dialog = document.getElementById("waitlist-dialog");

  document.querySelectorAll("[data-waitlist-open]").forEach((button) => {
    button.addEventListener("click", () => dialog.showModal());
  });
  dialog
    .querySelector(".waitlist-dialog__close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const box = dialog.getBoundingClientRect();
    const isInside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (event.target === dialog && !isInside) dialog.close();
  });
};

const submitEmail = async (form) => {
  const fields = new FormData(form);
  const response = await fetch(WAITLIST_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: fields.get("email"),
      list: form.dataset.list,
      source: form.dataset.source,
      website: fields.get("website"),
    }),
  });
  if (!response.ok) throw new Error(`Sign-up returned ${response.status}`);
};

const setUpEmailForm = (form) => {
  const success = form.parentElement.querySelector(".form-success");
  const error = form.parentElement.querySelector(".form-error");
  const button = form.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.hidden = true;
    button.disabled = true;
    form.setAttribute("aria-busy", "true");
    try {
      await submitEmail(form);
      form.hidden = true;
      success.hidden = false;
    } catch {
      error.hidden = false;
    } finally {
      button.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });
};

setUpMenu();
setUpWaitlistDialog();
document.querySelectorAll("form[data-list]").forEach(setUpEmailForm);
