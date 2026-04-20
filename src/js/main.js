import Haushaltsbuch from "./classes/Haushaltsbuch.js"

let haushaltsbuch = new Haushaltsbuch();
haushaltsbuch.anzeigen();


export default haushaltsbuch;

// --- Import/Export Event-Handler ---
document.addEventListener("DOMContentLoaded", () => {

    const exportBtn = document.getElementById("exportButton");
    const importBtn = document.getElementById("importButton");
    const fileInput = document.getElementById("importDatei");

    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            haushaltsbuch.exportieren();
        });
    }

    if (importBtn) {
        importBtn.addEventListener("click", () => {
            fileInput.click();
        });
    }

    if (fileInput) {
        fileInput.addEventListener("change", (event) => {
            const datei = event.target.files[0];
            if (datei) {
                haushaltsbuch.importieren(datei);
            }
        });
    }

});


