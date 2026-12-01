let photos = ["photo1.png", "photo2.png"];
let index = 0;

function changePhoto() { nextPhoto(); }

function nextPhoto() {
  index = (index + 1) % photos.length;
  document.getElementById("myPhoto").src = photos[index];
}

function prevPhoto() {
  index = (index - 1 + photos.length) % photos.length;
  document.getElementById("myPhoto").src = photos[index];
}