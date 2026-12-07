document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("page-ready");

    const welcome = document.getElementById("welcomeSlideshow");

if (welcome) {
    const slides = welcome.querySelectorAll(".welcome-slide");
    const enterButton = document.getElementById("enterWebsite");

    let currentSlide = 0;

    function showWelcomeSlide() {
        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        slides[currentSlide].classList.add("active");

        currentSlide = (currentSlide + 1) % slides.length;
    }

    showWelcomeSlide();

    const slideTimer = setInterval(showWelcomeSlide, 5000);

    function closeWelcome() {
        clearInterval(slideTimer);
        welcome.classList.add("close");

        setTimeout(function () {
            welcome.remove();
        }, 1800);
    }

    enterButton.addEventListener("click", closeWelcome);

    setTimeout(closeWelcome, 15000);
}


    document.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function (event) {
            const url = link.getAttribute("href");

            if (!url || url.startsWith("#") ||
                url.startsWith("mailto:") ||
                url.startsWith("https://") ||
                link.target === "_blank") {
                return;
            }

            event.preventDefault();
            document.body.classList.add("page-leaving");

            setTimeout(function () {
                window.location.href = url;
            }, 800);
        });
    });

    const messageButton = document.getElementById("messageButton");

    if (messageButton) {
        messageButton.onclick = function () {
            document.getElementById("message").textContent =
                "Thank you for visiting my tribute website.";
        };
    }

    function updateClock() {
        const clock = document.getElementById("clock");

        if (clock) {
            clock.textContent =
                "Current time: " + new Date().toLocaleTimeString();
        }
    }

    updateClock();
    setInterval(updateClock, 1000);

    const viewer = document.createElement("div");
    viewer.className = "slideshow";
const photoViewer = document.createElement("div");

photoViewer.className = "photo-viewer";

photoViewer.innerHTML = `
    <button class="viewer-close">&times;</button>
    <button class="viewer-previous">&#10094;</button>
    <img alt="Full-size photograph">
    <button class="viewer-next">&#10095;</button>
`;

document.body.appendChild(photoViewer);

let viewerPhotos = [];
let viewerIndex = 0;

function updateViewerPhotos() {
    viewerPhotos = Array.from(document.querySelectorAll(
        "main img, .hero-photo img, .marriage-feature img, .journey-photo, .gallery img"
    )).filter(function (image) {
        return image.complete && image.naturalWidth > 0;
    });

    viewerPhotos.forEach(function (image, index) {
        image.onclick = function () {
            viewerIndex = index;
            showFullPhoto();
        };
    });
}

function showFullPhoto() {
    const selectedPhoto = viewerPhotos[viewerIndex];

    if (!selectedPhoto) {
        return;
    }

    const viewerImage = photoViewer.querySelector("img");

    viewerImage.src = selectedPhoto.src;
    viewerImage.alt = selectedPhoto.alt;
    photoViewer.classList.add("active");
}

photoViewer.querySelector(".viewer-close").onclick = function () {
    photoViewer.classList.remove("active");
};

photoViewer.querySelector(".viewer-next").onclick = function () {
    viewerIndex = (viewerIndex + 1) % viewerPhotos.length;
    showFullPhoto();
};

photoViewer.querySelector(".viewer-previous").onclick = function () {
    viewerIndex =
        (viewerIndex - 1 + viewerPhotos.length) %
        viewerPhotos.length;

    showFullPhoto();
};

photoViewer.onclick = function (event) {
    if (event.target === photoViewer) {
        photoViewer.classList.remove("active");
    }
};

document.addEventListener("keydown", function (event) {
    if (!photoViewer.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        photoViewer.classList.remove("active");
    }

    if (event.key === "ArrowRight") {
        photoViewer.querySelector(".viewer-next").click();
    }

    if (event.key === "ArrowLeft") {
        photoViewer.querySelector(".viewer-previous").click();
    }
});

updateViewerPhotos();


    viewer.innerHTML = `
        <button class="slide-close">&times;</button>
        <button class="slide-button previous">&#10094;</button>
        <img class="slideshow-image" alt="Full photograph">
        <button class="slide-button next">&#10095;</button>
    `;

    document.body.appendChild(viewer);

    let pictures = [];
    let current = 0;

    function activateSlideshow() {
        pictures = Array.from(document.querySelectorAll(
            "main img, .hero-photo img, .marriage-feature img"
        ));

        pictures.forEach(function (picture, index) {
            picture.onclick = function () {
                current = index;
                viewer.querySelector(".slideshow-image").src =
                    picture.src;
                viewer.classList.add("show");
            };
        });
    }

    viewer.querySelector(".slide-close").onclick = function () {
        viewer.classList.remove("show");
    };

    viewer.querySelector(".next").onclick = function () {
        if (pictures.length === 0) return;
        current = (current + 1) % pictures.length;
        viewer.querySelector(".slideshow-image").src =
            pictures[current].src;
    };

    viewer.querySelector(".previous").onclick = function () {
        if (pictures.length === 0) return;
        current = (current - 1 + pictures.length) % pictures.length;
        viewer.querySelector(".slideshow-image").src =
            pictures[current].src;
    };
const mainAudio = document.getElementById("mainAudio");
const audioStatus = document.getElementById("audioStatus");

if (mainAudio) {
    mainAudio.addEventListener("loadedmetadata", function () {
        audioStatus.textContent = "Song ready. Press play.";
    });

    mainAudio.addEventListener("error", function () {
        audioStatus.textContent =
            "The song could not be loaded. Check the audio folder and filename.";
    });
}


    activateSlideshow();
});const videoViewer = document.createElement("div");

videoViewer.className = "video-viewer";

videoViewer.innerHTML = `
    <button class="close-video">&times;</button>
    <video controls playsinline></video>
`;

document.body.appendChild(videoViewer);

const largeVideo = videoViewer.querySelector("video");

document.querySelectorAll(".view-video-button").forEach(function (button) {
    button.addEventListener("click", function () {
        largeVideo.src = button.dataset.video;
        videoViewer.classList.add("active");
        largeVideo.play();
    });
});

videoViewer.querySelector(".close-video").addEventListener("click", function () {
    largeVideo.pause();
    largeVideo.removeAttribute("src");
    largeVideo.load();
    videoViewer.classList.remove("active");
});

videoViewer.addEventListener("click", function (event) {
    if (event.target === videoViewer) {
        largeVideo.pause();
        videoViewer.classList.remove("active");
    }
});

function updateWebsiteClock() {
    const clock = document.getElementById("websiteClock");
    const date = document.getElementById("websiteDate");

    if (!clock) {
        return;
    }

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    if (date) {
        date.textContent = now.toLocaleDateString("en-MY", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }
}

updateWebsiteClock();
setInterval(updateWebsiteClock, 1000);
