const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

function closeNavigation() {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "開啟導覽選單");
  mainNav.classList.remove("is-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "開啟導覽選單" : "關閉導覽選單");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

const imageViewer = document.querySelector(".image-viewer");
const viewerImage = imageViewer.querySelector(".image-viewer-image");
const viewerCaption = imageViewer.querySelector(".image-viewer-caption");

document.querySelectorAll(".image-zoom").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.querySelector("img");
    const caption = trigger.closest("figure").querySelector("figcaption");
    viewerImage.src = image.currentSrc || image.src;
    viewerImage.alt = image.alt;
    viewerCaption.textContent = caption.textContent;
    imageViewer.showModal();
  });
});

imageViewer.querySelector(".image-viewer-close").addEventListener("click", () => {
  imageViewer.close();
});

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    imageViewer.close();
  }
});

imageViewer.addEventListener("close", () => {
  viewerImage.removeAttribute("src");
  viewerImage.alt = "";
  viewerCaption.textContent = "";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (imageViewer.open) {
      imageViewer.close();
    }

    if (navToggle.getAttribute("aria-expanded") === "true") {
      closeNavigation();
    }
  }
});
