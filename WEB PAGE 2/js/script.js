// Two portrait photos of Abdul Cadri Rashid
const photos = [
  {
    src: "images/photo1.jpg",
    alt: "Portrait photo 1 of Abdul Cadri Rashid",
    label: "Photo 1 of 2"
  },
  {
    src: "images/photo2.jpg",
    alt: "Portrait photo 2 of Abdul Cadri Rashid",
    label: "Photo 2 of 2"
  }
];

let currentPhotoIndex = 0;

const photoFrame = document.getElementById("photoFrame");
const profilePhoto = document.getElementById("profilePhoto");
const photoCounter = document.getElementById("photoCounter");
const nextImageBtn = document.getElementById("nextImageBtn");
const prevImageBtn = document.getElementById("prevImageBtn");

photos.forEach((photo) => {
  const image = new Image();
  image.src = photo.src;
});

function showPhoto(index) {
  currentPhotoIndex = (index + photos.length) % photos.length;
  const activePhoto = photos[currentPhotoIndex];

  photoFrame.classList.add("is-switching");
  window.setTimeout(() => {
    profilePhoto.src = activePhoto.src;
    profilePhoto.alt = activePhoto.alt;
    photoCounter.textContent = activePhoto.label;
    photoFrame.classList.remove("is-switching");
  }, 120);
}

function nextPhoto() {
  showPhoto(currentPhotoIndex + 1);
}

function prevPhoto() {
  showPhoto(currentPhotoIndex - 1);
}

// Switch photo when clicking the image itself (Task 5)
photoFrame.addEventListener("click", nextPhoto);
photoFrame.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    nextPhoto();
  }
});

// Switch photo via Next Image and Previous Image buttons
nextImageBtn.addEventListener("click", nextPhoto);
prevImageBtn.addEventListener("click", prevPhoto);
