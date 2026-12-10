import { etat } from "./etat.js";
import { chargerDonnees } from "./donnees.js";

async function demarrer() {
  await chargerDonnees();

  // On affiche les données dans la console pour vérifier qu'on les a bien
  console.log(etat.donnees);
}

demarrer();