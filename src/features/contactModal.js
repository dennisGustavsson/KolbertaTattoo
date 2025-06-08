export const setupContactModal = () => {
  const openBtn = document.getElementById("openContactModal");
  const modal = document.getElementById("contactModal");
  const closeBtn = document.getElementById("closeContactModal");

  const openModal = () => modal.classList.remove("d-none");
  const closeModal = () => modal.classList.add("d-none");

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("d-none")) {
      closeModal();
    }
  });
};
