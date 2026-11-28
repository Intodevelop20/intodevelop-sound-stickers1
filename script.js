
const videoInput = document.getElementById("videoInput");
const videoPreview = document.getElementById("videoPreview");
const previewSection = document.getElementById("previewSection");
const videoName = document.getElementById("videoName");
const createButton = document.getElementById("createButton");

let selectedVideo = null;
let currentVideoURL = null;

videoInput.addEventListener("change", function () {
    const file = videoInput.files[0];

    if (!file) return;

    if (currentVideoURL) {
        URL.revokeObjectURL(currentVideoURL);
    }

    selectedVideo = file;
    currentVideoURL = URL.createObjectURL(file);

    videoPreview.src = currentVideoURL;
    videoPreview.load();

    videoName.textContent = file.name;
    previewSection.hidden = false;
    createButton.disabled = false;

    console.clear();

    console.log("=== DIAGNÓSTICO INTODEVELOP ===");
    console.log("Nombre:", file.name);
    console.log("Tipo MIME:", file.type || "No identificado");
    console.log("Tamaño:", (file.size / 1024 / 1024).toFixed(2) + " MB");
    console.log("Última modificación:", new Date(file.lastModified));
    console.log("URL:", currentVideoURL);
});

videoPreview.addEventListener("loadedmetadata", function () {
    console.log("=== VIDEO DETECTADO ===");
    console.log("Duración:", videoPreview.duration + " segundos");
    console.log("Ancho:", videoPreview.videoWidth);
    console.log("Alto:", videoPreview.videoHeight);
});

videoPreview.addEventListener("error", function () {
    const error = videoPreview.error;

    console.error("=== ERROR DEL REPRODUCTOR ===");
    console.error("Código:", error?.code);
    console.error("Mensaje:", error?.message);
});

createButton.addEventListener("click", function () {
    if (!selectedVideo) return;
    alert("Video recibido correctamente para diagnóstico.");
});
