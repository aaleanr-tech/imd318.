document.addEventListener("DOMContentLoaded", function () {
    const viewer = document.createElement("div");

    viewer.id = "simplePhotoViewer";
    viewer.innerHTML = `
        <button id="closePhoto">&times;</button>
        <img id="fullPhoto" alt="Full-size photograph">
    `;

    document.body.appendChild(viewer);

    const fullPhoto = document.getElementById("fullPhoto");
    const closePhoto = document.getElementById("closePhoto");

    document.querySelectorAll("img").forEach(function (photo) {
        if (photo.closest("#simplePhotoViewer")) return;

        photo.addEventListener("click", function () {
            fullPhoto.src = photo.src;
            fullPhoto.alt = photo.alt;
            viewer.classList.add("visible");
        });
    });

    closePhoto.addEventListener("click", function () {
        viewer.classList.remove("visible");
    });

    viewer.addEventListener("click", function (event) {
        if (event.target === viewer) {
            viewer.classList.remove("visible");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            viewer.classList.remove("visible");
        }
    });
});
