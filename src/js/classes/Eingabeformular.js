import Fehler from "./Fehler.js";
import haushaltsbuch from "./../main.js";

export default class Eingabeformular {

    constructor() {
        this._html = this._html_generieren();
    }

    _formulardaten_holen(e) {
        return {
            titel: e.target.elements.titel.value,
            betrag: e.target.elements.betrag.value,
            einnahme: e.target.elements.einnahme.checked,
            datum: e.target.elements.datum.valueAsDate
        }
    }

    _formulardaten_verarbeiten(formulardaten) {
        return {
            titel: formulardaten.titel.trim(),
            typ: formulardaten.einnahme === false ? "ausgabe" : "einnahme",
            betrag: parseFloat(formulardaten.betrag) * 100,
            datum: formulardaten.datum
        }
    }

    _formulardaten_validieren(formulardaten) {
        let fehler = [];
        if (formulardaten.titel === "") {
            fehler.push("Titel");
        }
        if (isNaN(formulardaten.betrag)) {
            fehler.push("Betrag");
        }
        if (formulardaten.datum === null) {
            fehler.push("Datum");
        }
        return fehler;
    }

    _datum_aktualisieren() {
        let datums_input = document.querySelector("#datum");
        if (datums_input !== null) {
            datums_input.valueAsDate = new Date();
        }
    }

    _absenden_event_hinzufuegen(eingabeformular) {
        eingabeformular.querySelector("#eingabeformular").addEventListener("submit", e => {
            e.preventDefault();
            let formulardaten = this._formulardaten_verarbeiten(this._formulardaten_holen(e));
            let formular_fehler = this._formulardaten_validieren(formulardaten);

            if (formular_fehler.length === 0) {
                haushaltsbuch.eintrag_hinzufuegen(formulardaten);

                let bestehende_fehlerbox = document.querySelector(".fehlerbox");
                if (bestehende_fehlerbox !== null) {
                    bestehende_fehlerbox.remove();
                }

                e.target.reset();
                this._datum_aktualisieren();

            } else {
                let fehler = new Fehler("folgende Felder wurden nicht korrekt ausgefüllt", formular_fehler);
                fehler.anzeigen();
            }
        });
    }

    // ---------------------------------------------------------
    // NEU: Export-Button
    // ---------------------------------------------------------
    _export_event_hinzufuegen(eingabeformular) {
        eingabeformular.querySelector("#exportieren-btn").addEventListener("click", () => {
            haushaltsbuch.exportieren();
        });
    }

    // ---------------------------------------------------------
    // NEU: Import-Button
    // ---------------------------------------------------------
    _import_event_hinzufuegen(eingabeformular) {
        const importButton = eingabeformular.querySelector("#importieren-btn");
        const fileInput = eingabeformular.querySelector("#importieren-datei");

        importButton.addEventListener("click", () => {
            fileInput.click();
        });

        fileInput.addEventListener("change", () => {
            if (fileInput.files.length > 0) {
                haushaltsbuch.importieren(fileInput.files[0]);
            }
        });
    }

    _html_generieren() {

        let eingabeformular = document.createElement("section");
        eingabeformular.setAttribute("id", "eingabeformular-container");

        eingabeformular.innerHTML = `
        <form id="eingabeformular" action="#" method="get"></form>

        <div class="eingabeformular-zeile">
            <h1>Neue Einnahme / Ausgabe hinzufügen</h1>
        </div>

        <div class="eingabeformular-zeile">
            <div class="titel-typ-eingabe-gruppe">
                <label for="titel">Titel</label>
                <input type="text" id="titel" form="eingabeformular" name="titel" placeholder="z.B. Einkaufen" size="10">

                <input type="radio" id="einnahme" name="typ" value="einnahme" form="eingabeformular">
                <label for="einnahme">Einnahme</label>

                <input type="radio" id="ausgabe" name="typ" value="ausgabe" form="eingabeformular" checked>
                <label for="ausgabe">Ausgabe</label>
            </div>
        </div>

        <div class="eingabeformular-zeile">
            <div class="betrag-datum-eingabe-gruppe">
                <label for="betrag">Betrag</label>
                <input type="number" id="betrag" name="betrag" form="eingabeformular" placeholder="z.B. 10,42" step="0.01">

                <label for="datum">Datum</label>
                <input type="date" id="datum" name="datum" form="eingabeformular">
            </div>
        </div>

        <div class="eingabeformular-zeile">
            <button class="standard" type="submit" form="eingabeformular">Hinzufügen</button>

            <!-- NEU: Export -->
            <button class="standard" id="exportieren-btn" type="button">Exportieren</button>

            <!-- NEU: Import -->
            <input type="file" id="importieren-datei" accept="application/json" style="display:none">
            <button class="standard" id="importieren-btn" type="button">Importieren</button>
        </div>
        `;

        this._absenden_event_hinzufuegen(eingabeformular);
        this._export_event_hinzufuegen(eingabeformular);
        this._import_event_hinzufuegen(eingabeformular);

        return eingabeformular;
    }

    anzeigen() {
        let body = document.querySelector("body");
        if (body !== null) {
            body.insertAdjacentElement("afterbegin", this._html);
            this._datum_aktualisieren();
        }
    }
}
