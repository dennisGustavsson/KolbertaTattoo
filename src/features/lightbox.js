export const setupLightbox = () => {
  let currentIndex = -1;
  const allImages = Array.from(document.querySelectorAll("#gallery img"));
  let visibleImages = []; // Håller koll på synliga bilder
  const maxVisible = 4;

  // ❗ Initialt: dölj alla utom de 4 första
  const galleryItems = Array.from(
    document.querySelectorAll("#gallery .col-sm-6")
  );
  galleryItems.forEach((el, index) => {
    if (index >= maxVisible) el.classList.add("d-none");
  });

  // Lightbox-overlay
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.className = `
    position-fixed top-0 start-0 w-100 h-100 bg-white bg-opacity-75 
    d-flex align-items-center justify-content-center z-50 d-none mt-5
  `;

  const lightboxImage = document.createElement("img");
  lightboxImage.className = "mw-100 mh-100 rounded shadow-lg";
  lightboxImage.setAttribute("tabindex", "0");

  const leftButton = document.createElement("button");
  leftButton.innerHTML = "&#11244;";
  leftButton.className = `
    position-absolute start-0 ms-3 btn px-lg-4 btn-shadow fs-3 fw-bold 
    rounded-pill bg-white
  `;

  const rightButton = document.createElement("button");
  rightButton.innerHTML = "&#11246;";
  rightButton.className = `
    position-absolute end-0 me-3 px-lg-4 btn btn-shadow fs-3 fw-bold 
    rounded-pill bg-white
  `;

  const closeButton = document.createElement("button");
  closeButton.innerHTML = "✖";
  closeButton.className = `
    position-absolute top-0 end-0 mt-5 me-3 btn fs-4 px-3 py-2 
    fw-bold btn-shadow rounded-pill bg-white z-50
  `;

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
  });
};
