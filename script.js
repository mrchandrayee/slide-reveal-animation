const galleryItems = document.querySelectorAll(".gallery-item");

function toggleReveal(item) {
  const revealed = item.classList.toggle("is-revealed");
  item.setAttribute("aria-expanded", String(revealed));
}

galleryItems.forEach((item) => {
  item.addEventListener("click", () => toggleReveal(item));

  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleReveal(item);
    }
  });

  // Keep accessibility state in sync when pointer hover reveals the image.
  item.addEventListener("mouseenter", () => item.setAttribute("aria-expanded", "true"));
  item.addEventListener("mouseleave", () => {
    if (!item.classList.contains("is-revealed")) {
      item.setAttribute("aria-expanded", "false");
    }
  });
});
