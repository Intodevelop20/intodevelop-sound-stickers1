const videoInput = document.getElementById("videoInput");
const videoPreview = document.getElementById("videoPreview");
const previewSection = document.getElementById("previewSection");
const videoName = document.getElementById("videoName");
const createButton = document.getElementById("createButton");

let selectedVideo = null;
let currentVideoURL = null;

let ffmpeg = null;
let ffmpegLoaded = false;
let ffmpegLoading = false;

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
    alert("PRUEBA INTODEVELOP V2");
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

// Convierte archivos descargados en direcciones temporales
async function toBlobURL(url, mimeType) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("No se pudo descargar: " + url);
    }

    const blob = await response.blob();

    return URL.createObjectURL(
        new Blob([blob], { type: mimeType })
    );
}

// Carga FFmpeg cuando se pulsa el botón
createButton.addEventListener("click", async function () {
    if (!selectedVideo || ffmpegLoading) return;

    if (ffmpegLoaded) {
        alert("¡FFmpeg está cargado correctamente!");
        return;
    }

    try {
        ffmpegLoading = true;
        createButton.disabled = true;
        createButton.textContent = "Cargando motor...";

        const FFmpegClass = window.FFmpegWASM?.FFmpeg;
        alert("Biblioteca detectada: " + typeof FFmpegClass);
        alert("LLEGUÉ A LA DESCARGA DEL NÚCLEO");

        if (typeof FFmpegClass !== "function") {
            throw new Error("No se encontró la biblioteca FFmpeg.");
        }

        ffmpeg = new FFmpegClass();

        ffmpeg.on("log", ({ message }) => {
            console.log("[FFmpeg]", message);
        });

        const baseURL =
            "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd";

        alert("INICIANDO DESCARGA DEL WORKER");
        const workerURL = await toBlobURL(
    new URL(
        "libs/ffmpeg/814.ffmpeg.min.js",
        window.location.href
    ).href,
    "text/javascript"
);
        alert("WORKER DESCARGADO CORRECTAMENTE");
        
        console.log("Descargando núcleo de FFmpeg...");
        alert("PASO 1: Iniciando descarga del núcleo");

        const coreURL = await toBlobURL(
    `${baseURL}/ffmpeg-core.js`,
    "text/javascript"
);

const wasmURL = await toBlobURL(
    `${baseURL}/ffmpeg-core.wasm`,
    "application/wasm"
);

        console.log("Iniciando FFmpeg...");
        alert("PASO 2: Núcleo descargado. Iniciando FFmpeg");

        console.log("Intentando cargar FFmpeg...");

await ffmpeg.load({
    classWorkerURL: workerURL,
    coreURL,
    wasmURL
});
alert("PASO 3: ¡FFmpeg terminó de cargar!");

        ffmpegLoaded = true;

        console.log("=== INTODEVELOP: FFmpeg LISTO ===");

        alert(
            "¡FFmpeg se ha cargado correctamente! " +
            "Todavía falta implementar la conversión."
        );

    } catch (error) {
        console.error("ERROR AL CARGAR FFMPEG:", error);

        alert(
    "ERROR AL CARGAR FFMPEG:\n\n" +
    (error?.message || String(error))
);

    } finally {
        ffmpegLoading = false;
        createButton.disabled = !selectedVideo;
        createButton.textContent = "Crear sticker";
    }
});
