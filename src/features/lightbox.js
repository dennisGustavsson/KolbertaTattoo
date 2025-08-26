export const setupLightbox = () => {
  let currentIndex = -1;
  const allImages = Array.from(document.querySelectorAll("#gallery img"));
  let visibleImages = []; // Håller koll på synliga bilder
  const maxVisible = 3;

  // ❗ Initialt: dölj alla utom de 4 första
  const galleryItems = Array.from(
    document.querySelectorAll("#gallery .gallery-item")
  );
  galleryItems.forEach((el, index) => {
    if (index >= maxVisible) el.classList.add("d-none");
  });

  // Lightbox-overlay
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.className = "lightbox-overlay d-none";

  const lightboxImage = document.createElement("img");
  lightboxImage.className = "lightbox-image";
  lightboxImage.setAttribute("tabindex", "0");

  const leftButton = document.createElement("button");
  leftButton.innerHTML = "&#11244;";
  leftButton.className = "lightbox-btn lightbox-btn-left";

  const rightButton = document.createElement("button");
  rightButton.innerHTML = "&#11246;";
  rightButton.className = "lightbox-btn lightbox-btn-right";

  const closeButton = document.createElement("button");
  closeButton.innerHTML = "✖";
  closeButton.className = "lightbox-btn lightbox-btn-close";

  lightbox.appendChild(lightboxImage);
  lightbox.appendChild(leftButton);
  lightbox.appendChild(rightButton);
  lightbox.appendChild(closeButton);
  document.body.appendChild(lightbox);

  function openLightbox(index) {
    currentIndex = index;
    lightboxImage.src = allImages[currentIndex].src;
    lightbox.classList.remove("d-none");
    lightboxImage.focus();
  }

  function closeLightbox() {
    lightbox.classList.add("d-none");
    lightboxImage.src = "";
    currentIndex = -1;
  }

  function showNext() {
    if (currentIndex < allImages.length - 1) {
      currentIndex++;
      lightboxImage.src = allImages[currentIndex].src;
    }
  }

  function showPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      lightboxImage.src = allImages[currentIndex].src;
    }
  }

  // Bildklick – för alla bilder (även de som visas senare)
  allImages.forEach((img, index) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => openLightbox(index));
  });

  rightButton.addEventListener("click", showNext);
  leftButton.addEventListener("click", showPrev);
  closeButton.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("d-none")) return;
    switch (e.key) {
      case "Escape":
        closeLightbox();
        break;
      case "ArrowRight":
        showNext();
        break;
      case "ArrowLeft":
        showPrev();
        break;
    }
  });

  // "Visa fler / färre"-knapp
  const toggleButton = document.getElementById("loadMoreBtn");

  let expanded = false;

  toggleButton.addEventListener("click", () => {
    expanded = !expanded;

    galleryItems.forEach((el, index) => {
      if (index >= maxVisible) {
        el.classList.toggle("d-none", !expanded);
      }
    });

    toggleButton.textContent = expanded
      ? "Visa färre bilder"
      : "Visa fler bilder";

    if (window.AOS && typeof window.AOS.refresh === "function") {
      window.AOS.refresh();
    }
  });

  // Close lightbox when clicking outside the image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
};
