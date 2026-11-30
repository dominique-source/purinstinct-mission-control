import type { Mission, State } from "@/types";

/**
 * Chantier exploratoire : aucun contact, montant, partenaire ou événement n'est
 * présumé engagé. Migration non destructive et idempotente.
 */
export const FONDS_DOMINIQUE_SOUCY_UPDATE = "fonds-dominique-soucy-artistes-sportifs-2026-11-30-v1";

const mission: Mission = {
  id: "FDS1",
  worldId: "financement",
  status: "active",
  title: "EXPLORER LE FONDS DOMINIQUE SOUCY — ARTISTES & SPORTIFS",
  objective: "Étudier un événement-bénéfice d'affaires et culturel pour mobiliser du financement sans céder d'équité.",
  description:
    "Piste exploratoire reliée à la stratégie de financement PürInstinct Games : créer une soirée originale combinant affaires, artistes, humour, sport-spectacle et éventuellement cirque. Ne pas présenter le fonds comme un organisme de bienfaisance constitué, ni promettre de reçus fiscaux sans cadre confirmé.",
  notes: [
    "Nom de travail : « Fonds Dominique Soucy — Artistes & Sportifs ». Ni fonds légalement créé, ni campagne lancée.",
    "Format envisagé : 5 à 7 d'affaires, souper-spectacle, humour, intervention artistique, performance sportive / cirque. Salle commanditée possible (p. ex. Le Capitole à Québec), à vérifier.",
    "Personnes évoquées pour exploration seulement : Vincent Bernier, Juan Rivera, Kenneth (cirque), ainsi que des entrepreneurs ou figures de Québec comme M. Tanguay; Pierre Lavoie comme possibilité non sollicitée. Personne n'est confirmé partenaire, artiste ou organisateur.",
    "Recherche d'un financement substantiel en une soirée : revenus billetterie, tables corporatives, commandites, encan ou prestations en nature. Calculer les coûts et le produit net, éviter de traiter les billets comme des dons fiscaux.",
    "Préciser la répartition éventuelle entre PürInstinct Games et Dom Soucy Media ainsi que l'entité légale recevant les fonds. Valider les règles de collecte et de commandite avec des professionnels compétents.",
    "Lien stratégique : thermomètre de financement de 500 000 $ dans Mission Control. Zéro montant ne doit être comptabilisé avant engagement réel ou encaissement.",
    "L'étude du concept se poursuivra dans une discussion indépendante, sans détourner les priorités de lancement scolaire 2027.",
  ].join("\n"),
  xpReward: 0,
  tasks: [
    { id: "FDS1-0", title: "Définir la promesse, les bénéficiaires et le modèle financier du fonds (proposition seulement)", completed: false, xp: 0 },
    { id: "FDS1-1", title: "Comparer 5 à 7 d'affaires, souper-spectacle et événement sport-cirque, avec budget et revenu net visé", completed: false, xp: 0 },
    { id: "FDS1-2", title: "Préparer une courte liste de personnes à approcher, sans présumer de leur participation", completed: false, xp: 0 },
    { id: "FDS1-3", title: "Valider structure légale, commandites, reçus fiscaux éventuels et répartition PürInstinct / Dom Soucy Media", completed: false, xp: 0 },
  ],
  dependencies: [],
  order: 200,
  isBoss: false,
  planningState: "upcoming",
};

export function applyFondsDominiqueSoucyUpdate(state: State): State {
  if (state.contentUpdates?.includes(FONDS_DOMINIQUE_SOUCY_UPDATE)) return state;
  const hasFunding = state.worlds.some((world) => world.id === "financement");
  const exists = state.missions.some((item) => item.id === mission.id);
  return {
    ...state,
    missions: hasFunding && !exists ? [...state.missions, mission] : state.missions,
    contentUpdates: [...(state.contentUpdates ?? []), FONDS_DOMINIQUE_SOUCY_UPDATE],
  };
}
