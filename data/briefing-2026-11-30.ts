import type { DailyAction } from "@/lib/daily-plan";
import type { State } from "@/types";

export const BRIEFING_20261130_UPDATE = "briefing-2026-11-30-lancement-financement-v1";

const actions: DailyAction[] = [
  {
    id: "briefing-20261130-laval",
    date: "2026-11-30", worldId: "vanier", status: "todo", order: 1, history: [],
    title: "Recontacter l'école de Laval pour une activation mi-décembre",
    detail: "Proposer une démonstration PürInstinct Games accélérée avec élèves OU enseignants dans la semaine du 14 décembre 2026, pour permettre à Jonathan Marcotte de voir le concept. Vérifier disponibilité, durée, lieu, autorisations et personne responsable. École exacte à confirmer.",
  },
  {
    id: "briefing-20261130-video-youri",
    date: "2026-11-30", worldId: "vanier", status: "waiting", order: 2, history: [],
    title: "Recevoir et valider la vidéo officielle de Youri",
    detail: "Livraison espérée le 30 novembre ou le 1er décembre, non confirmée. Vérifier version approuvée et droits d'utilisation avant envois aux écoles, partenaires, réseaux et élus.",
  },
  {
    id: "briefing-20261130-ecoles",
    date: "2026-11-30", worldId: "vanier", status: "todo", order: 3, history: [],
    title: "Préparer la conversion des écoles en contrats annuels",
    detail: "Revoir le statut réel des 20 écoles intéressées (lettre d'intention, financement, élèves, date, contrat). Structurer une offre annuelle adaptée au budget des écoles publiques. Ne pas assimiler un intérêt positif à un contrat signé ni prévoir des revenus sur plusieurs années sans engagement.",
  },
  {
    id: "briefing-20261130-proludique",
    date: "2026-11-30", worldId: "financement", status: "waiting", order: 4, history: [],
    title: "Proludique : obtenir le devis des 15 plateaux gonflables",
    detail: "Attendre la soumission, sans inventer de coût. Étudier ensuite deux options de trésorerie : 50 % à la commande et 50 % à date fixe en juin 2027, ou prix total payé à dates fixes sur trois ans contre partenariat média valorisé séparément. Aucun rabais ni équité demandés; offres non encore proposées/acceptées.",
  },
  {
    id: "briefing-20261130-financement",
    date: "2026-11-30", worldId: "financement", status: "todo", order: 5, history: [],
    title: "Lancer le plan de financement 500 000 $ sans dilution prioritaire",
    detail: "Faire l'inventaire des sources : écoles contractées, commanditaires Games, Dom Soucy Media, dons du public, élus/programmes, fondations, ventes, crédit fournisseur, prêts. Distinguer pistes, engagements signés, fonds disponibles. Objectif de travail 500 000 $ à réviser après devis CAPEX et besoin de fonds de roulement. Échanger avec Karl Achy sur un rôle financier possible sans présumer d'accord.",
  },
  {
    id: "briefing-20261201-video-relances",
    date: "2026-12-01", worldId: "vanier", status: "waiting", order: 1, history: [],
    title: "Après réception de la vidéo : relancer les écoles",
    detail: "Envoyer le contenu officiellement validé aux écoles, en priorité les contacts déjà positifs et les 36 premiers prospects. Demander élèves, budget, date et engagement annuel. Si la vidéo manque, ne pas prétendre avoir relancé.",
  },
  {
    id: "briefing-20261201-partenaires",
    date: "2026-12-01", worldId: "financement", status: "todo", order: 2, history: [],
    title: "Préparer les démarches commanditaires et élus",
    detail: "Prioriser partenaires privés, organismes, fondations et élus locaux pour les Games, sans confondre partenariats commerciaux et aides publiques. Identifier les décideurs, leur angle d'intérêt et les prochaines démarches. Aucune contribution non obtenue n'est enregistrée comme garantie.",
  },
  {
    id: "briefing-20261202-montreal-plan-b",
    date: "2026-12-02", worldId: "vanier", status: "todo", order: 1, history: [],
    title: "Activer le plan B Montréal si Laval n'est pas disponible",
    detail: "Si la première école refuse ou ne peut accueillir l'activité dans la semaine du 14 décembre, préparer un message ciblé sur les réseaux sociaux pour recruter une école à Montréal ou Laval, avec une démonstration courte pour Jonathan Marcotte.",
  },
  {
    id: "briefing-20261202-activation",
    date: "2026-12-02", worldId: "vanier", status: "todo", order: 2, history: [],
    title: "Organiser le prototype d'activation du 14 décembre",
    detail: "Confirmer école, participants (élèves ou enseignants), calendrier, version accélérée des jeux, matériel, assurances/autorisations, personnel et participation de Jonathan Marcotte. Ne pas considérer la date ni le lieu comme confirmés.",
  },
];

export function applyBriefing20261130Update(state: State): State {
  if (state.contentUpdates?.includes(BRIEFING_20261130_UPDATE)) return state;
  const dailyActions = [...(state.dailyActions ?? [])];
  for (const action of actions) {
    if (dailyActions.some((existing) => existing.id === action.id ||
      (existing.date === action.date &&
       existing.title.trim().toLocaleLowerCase("fr") === action.title.trim().toLocaleLowerCase("fr"))
    )) continue;
    if (dailyActions.filter((existing) => existing.date === action.date).length >= 5) continue;
    if (!state.worlds.some((world) => world.id === action.worldId)) continue;
    dailyActions.push({
      ...action,
      order: Math.max(0, ...dailyActions.filter((item) => item.date === action.date).map((item) => item.order)) + 1,
    });
  }
  return {
    ...state, dailyActions,
    contentUpdates: [...(state.contentUpdates ?? []), BRIEFING_20261130_UPDATE],
  };
}
