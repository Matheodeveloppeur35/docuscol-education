const recherche = document.getElementById("recherche");
const categorie = document.getElementById("categorie");
const affichage = document.getElementById("affichage");
const catalogue = document.getElementById("catalogue");
const resultats = document.getElementById("resultats");
const fiches = [...catalogue.querySelectorAll("[data-categorie]")];

function normaliser(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function filtrer() {
  const mots = normaliser(recherche.value).trim().split(/\s+/).filter(Boolean);
  let total = 0;

  for (const fiche of fiches) {
    const texte = normaliser(fiche.textContent);
    const bonneCategorie = !categorie.value || fiche.dataset.categorie === categorie.value;
    fiche.hidden = !(bonneCategorie && mots.every(mot => texte.includes(mot)));
    if (!fiche.hidden) total++;
  }

  resultats.textContent = total === 0
    ? "Aucun document ne correspond à cette recherche."
    : `${total} document${total > 1 ? "s" : ""}`;
}

recherche.addEventListener("input", filtrer);
categorie.addEventListener("change", filtrer);
affichage.addEventListener("change", () => {
  catalogue.classList.toggle("vue-liste", affichage.value === "liste");
});

filtrer();
