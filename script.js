const galleryTrack = document.getElementById("galleryTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");
const closeModal = document.querySelector(".close-modal");
const profileInput = document.getElementById("profileInput");
const profileImg = document.querySelector(".profile-img");
const toast = document.getElementById("toast");
let toastTimer;

function getGalleryStep() {
  const item = galleryTrack.querySelector(".work-item");
  if (!item) return 300;
  const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;
  return item.getBoundingClientRect().width + gap;
}

prevBtn.addEventListener("click", () => {
  galleryTrack.scrollBy({ left: -getGalleryStep(), behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
  galleryTrack.scrollBy({ left: getGalleryStep(), behavior: "smooth" });
});

document.querySelectorAll(".work-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    modalImg.src = image.src;
    modalImg.alt = image.alt;
    modalCaption.textContent = item.dataset.title || image.alt;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
  modalImg.src = "";
}

closeModal.addEventListener("click", closeLightbox);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeLightbox();
  }
});

profileInput.addEventListener("change", () => {
  const [file] = profileInput.files;
  if (!file || !file.type.startsWith("image/")) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    profileImg.src = reader.result;
  });
  reader.readAsDataURL(file);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll("[data-copy]").forEach((item) => {
  item.addEventListener("click", async (event) => {
    if (event.ctrlKey || event.metaKey) return;

    const text = item.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Teks berhasil disalin!");
    } catch {
      showToast(text);
    }
  });
});
