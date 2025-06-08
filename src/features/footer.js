export function setupFooterAnimation() {
  const footer = document.querySelector("footer");
  const background = document.querySelector(".footer-image");

  if (!footer || !background) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          background.classList.add("visible");
        } else {
          background.classList.remove("visible");
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  observer.observe(footer);
}