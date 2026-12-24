
function calculerMoyenne() {
    const notes = [
        document.getElementById("note1").value,
        document.getElementById("note2").value,
        document.getElementById("note3").value
    ];

    const resultat = document.getElementById("resultat");

    if (notes.some(note => note === "")) {
        resultat.textContent = "Veuillez remplir toutes les notes.";
        return;
    }

    const valeurs = notes.map(Number);

    if (valeurs.some(note => !Number.isFinite(note) || note < 0 || note > 20)) {
        resultat.textContent = "Les notes doivent être comprises entre 0 et 20.";
        return;
    }

    const moyenne = valeurs.reduce((total, note) => total + note, 0) / valeurs.length;

    resultat.textContent = "Ta moyenne est : " + moyenne.toFixed(2) + " / 20";
}
