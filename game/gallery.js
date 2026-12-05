const dialog = document.querySelector("#screenshot-dialog");
const preview = dialog?.querySelector(".lightbox-image");
const caption = dialog?.querySelector("#lightbox-caption");
const closeButton = dialog?.querySelector(".lightbox-close");

if (dialog && preview && caption && closeButton && typeof dialog.showModal === "function") {
  document.querySelectorAll(".shot-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = link.href;
      preview.alt = link.querySelector("img").alt;
      caption.textContent = link.dataset.caption;
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
