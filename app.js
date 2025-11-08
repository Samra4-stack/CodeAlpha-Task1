const images = [
  { src: "https://picsum.photos/id/1015/1200/800", thumb: "https://picsum.photos/id/1015/600/400", title: "Misty Mountain", category: "nature" },
  { src: "https://picsum.photos/id/1025/1200/800", thumb: "https://picsum.photos/id/1025/600/400", title: "Playful Pup", category: "pets" },
  { src: "https://picsum.photos/id/1011/1200/800", thumb: "https://picsum.photos/id/1011/600/400", title: "Foggy Forest", category: "nature" },
  { src: "https://picsum.photos/id/1031/1200/800", thumb: "https://picsum.photos/id/1031/600/400", title: "City Sunrise", category: "city" },
  { src: "https://picsum.photos/id/237/1200/800", thumb: "https://picsum.photos/id/237/600/400", title: "Curious Doggo", category: "pets" },
  { src: "https://picsum.photos/id/1040/1200/800", thumb: "https://picsum.photos/id/1040/600/400", title: "Modern Skyline", category: "city" },
  { src: "https://picsum.photos/id/1069/1200/800", thumb: "https://picsum.photos/id/1069/600/400", title: "Seaside Cliffs", category: "nature" },
  { src: "https://picsum.photos/id/1024/1200/800", thumb: "https://picsum.photos/id/1024/600/400", title: "Frenchie Pose", category: "pets" }
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbCaption = document.getElementById("lightboxCaption");

let currentIndex = 0;

// Render gallery
function renderGallery(filter = "all") {
  gallery.innerHTML = "";
  const list = images.filter(img => filter === "all" ? true : img.category === filter);

  list.forEach((img, i) => {
    const card = document.createElement("figure");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${img.thumb}" alt="${img.title}">
      <figcaption class="meta">${img.title}</figcaption>
    `;
    card.addEventListener("click", () => openLightbox(images.indexOf(img)));
    gallery.appendChild(card);
  });
}

// Lightbox controls
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}
function updateLightbox() {
  const img = images[currentIndex];
  lbImg.src = img.src;
  lbCaption.textContent = img.title;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
function nextImg() {
  currentIndex = (currentIndex + 1) % images.length;
  updateLightbox();
}
function prevImg() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightbox();
}

// Event listeners
document.getElementById("nextBtn").addEventListener("click", nextImg);
document.getElementById("prevBtn").addEventListener("click", prevImg);
document.getElementById("closeBtn").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "ArrowRight") nextImg();
  if (e.key === "ArrowLeft") prevImg();
  if (e.key === "Escape") closeLightbox();
});

// Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });
});

// Image filters
const container = document.querySelector(".container");
document.getElementById("toggleGrayscale").addEventListener("click", () => {
  container.classList.toggle("grayscale");
  container.classList.remove("sepia");
});
document.getElementById("toggleSepia").addEventListener("click", () => {
  container.classList.toggle("sepia");
  container.classList.remove("grayscale");
});

// Initial render
renderGallery();
