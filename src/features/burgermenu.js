export function setupBurgerMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const headTitle = document.getElementById("headtitleid");

  menuToggle.addEventListener("click", function () {
    const isMenuOpen = navMenu.classList.contains("show");

    if (isMenuOpen) {
      // Closing: delay showing headTitle until menu closes (matches CSS transition)
      navMenu.classList.remove("show");
      setTimeout(() => {
        headTitle.classList.remove("hideTitle");
      }, 300); // 300ms matches your SCSS transition
    } else {
      // Opening: hide headTitle immediately
      headTitle.classList.add("hideTitle");
      navMenu.classList.add("show");
    }
  });
}
