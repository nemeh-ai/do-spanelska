const dialog = document.querySelector("#photo");
const image = dialog.querySelector("img");
const caption = dialog.querySelector("figcaption");
let current = 0;
let photos = [];

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const photo = photos[current];
  const description = photo.querySelector("img").alt;
  image.src = photo.href;
  image.alt = description;
  caption.textContent = description;
}

document.querySelectorAll(".gallery").forEach((gallery) => {
  const links = [...gallery.querySelectorAll("a")];
  links.forEach((photo, index) => {
    photo.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photos = links;
      showPhoto(index);
      dialog.showModal();
    });
  });
});

dialog.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => showPhoto(current + Number(button.dataset.step)));
});

dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(current - 1);
  if (event.key === "ArrowRight") showPhoto(current + 1);
});
