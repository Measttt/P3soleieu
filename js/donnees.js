import { etat } from "./etat.js";

export async function chargerDonnees() {
  const reponse = await fetch("data/data.json");
  etat.donnees = await reponse.json();
}