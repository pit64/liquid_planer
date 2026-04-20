import Navigationsleiste from "./Navigationsleiste.js";
import Eingabeformular from "./Eingabeformular.js";
import Monatslistensammlung from "./Monatslistensammlung.js";
import Gesamtbilanz from "./Gesamtbilanz.js";
import Eintrag from "./Eintrag.js";

export default class Haushaltsbuch{

    constructor() {
        this._eintraege = [];
        this._navigationsleiste = new Navigationsleiste();
        this._eingabeformular = new Eingabeformular();
        this._monatslistensammlung = new Monatslistensammlung();
        this._gesamtbilanz = new Gesamtbilanz();
        this._wiederherstellen();
    }
   
    eintrag_hinzufuegen(formulardaten) {
        let neuer_eintrag = new Eintrag(
            formulardaten.titel,
            formulardaten.betrag,
            formulardaten.typ,
            formulardaten.datum
        );
        this._eintraege.push(neuer_eintrag);
        this._monatslistensammlung.aktualisieren(this._eintraege);
        this._gesamtbilanz.aktualisieren(this._eintraege);  
        this._speichern();    
    }

    eintrag_entfernen(timestamp){
        let start_index;
        for (let i = 0; i < this._eintraege.length; i++) {
            if (this._eintraege[i].timestamp() === parseInt(timestamp)) {
                start_index = i;
                break;
            }
        }
        this._eintraege.splice(start_index, 1);
        this._monatslistensammlung.aktualisieren(this._eintraege);
        this._gesamtbilanz.aktualisieren(this._eintraege);
        this._speichern();
    }

    _speichern() {
        localStorage.setItem("eintraege", JSON.stringify(this._eintraege));
    }
    
    _wiederherstellen() {
        let gespeicherte_eintraege = localStorage.getItem("eintraege");
        if ( gespeicherte_eintraege !== null) {
            JSON.parse(gespeicherte_eintraege).forEach(eintrag => {
                this.eintrag_hinzufuegen({
                titel: eintrag._titel,
                betrag: eintrag._betrag,
                typ: eintrag._typ,
                datum: new Date(eintrag._datum)
                });
            });
        }
    }
    
    exportieren() {
    const daten = JSON.stringify(this._eintraege, null, 2);
    const blob = new Blob([daten], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "haushaltsbuch_export.json";
    a.click();

    URL.revokeObjectURL(url);
}

    importieren(datei) {
    const reader = new FileReader();

    reader.onload = (event) => {
        try {
            const daten = JSON.parse(event.target.result);

            if (!Array.isArray(daten)) {
                throw new Error("Ungültiges Format: Erwartet wurde ein Array.");
            }

            // alte Einträge löschen
            this._eintraege = [];

            daten.forEach(eintrag => {
                this.eintrag_hinzufuegen({
                    titel: eintrag._titel,
                    betrag: eintrag._betrag,
                    typ: eintrag._typ,
                    datum: new Date(eintrag._datum)
                });
            });

            alert("Daten erfolgreich importiert!");

        } catch (fehler) {
            alert("Fehler beim Importieren: " + fehler.message);
        }
    };

    reader.readAsText(datei);
}


    anzeigen() {
        this._navigationsleiste.anzeigen();
        this._eingabeformular.anzeigen();
        this._monatslistensammlung.anzeigen();
        this._gesamtbilanz.anzeigen();

    }

}
  
