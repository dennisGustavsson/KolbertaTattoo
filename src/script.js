import { setupBurgerMenu } from "./features/burgermenu.js";
import { setupContactModal } from "./features/contactModal.js";
import { setupFooterAnimation } from "./features/footer.js";
import { setupLightbox } from "./features/lightbox.js";

document.addEventListener("DOMContentLoaded", () => {
  setupBurgerMenu();
  setupLightbox();
  setupFooterAnimation();
  setupContactModal();
});
