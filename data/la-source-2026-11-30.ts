import type { DailyAction } from "@/lib/daily-plan";
import type { Mission, State } from "@/types";

/**
 * Mise à jour non destructive : rencontre du 30 novembre 2026 avec
 * Chantal Beaulieu-Chassé et la direction de l'école de la Source.
 * Participation envisagée, pas de contrat ni de lettre d'intention reçus.
 */
export const LA_SOURCE_20261130_UPDATE = "la-source-58-eleves-suivi-gabrielle-2026-11-30-v1";

export function applyLaSource20261130Update(state: State): State {
  if (state.contentUpdates?.includes(LA_SOURCE_20261130_UPDATE)) return state;

  const hasSchoolWorld = state.worlds.some((world) => world.id === "vanier");
  const missionId = "games-la-source-58-2026-11-30";
  const mission: Mission = {
    id: missionId,
    worldId: "vanier",
    status: "active",
    title: "LA SOURCE — 58 ÉLÈVES, 5e ET 6e ANNÉE",
    objective: "Formaliser la participation de La Source et recruter cinq écoles primaires supplémentaires du secteur Roger-Comtois.",
    description:
      "Rencontre du 30 novembre 2026 avec Chantal Beaulieu-Chassé et la direction de l'école primaire de la Source : volonté de participer aux PürInstinct Games avec 58 élèves de 5e et 6e année. Développer une formule regroupant d'autres écoles du Centre de services scolaire de la Capitale.",
    notes:
      "Statut : accueil favorable de l'école et de la direction, participation envisagée pour 58 élèves. Aucun contrat signé, lettre d'intention reçue ni financement confirmé à cette date. Gabrielle Prévost, conseillère pédagogique, est le contact pour obtenir environ cinq introductions vers des écoles autour de Roger-Comtois.",
    xpReward: 0,
    tasks: [
      {
        id: "games-la-source-58-2026-11-30-contact",
        title: "Envoyer le courriel préparé à Gabrielle Prévost et demander cinq introductions",
        completed: false,
        xp: 0,
      },
      {
        id: "games-la-source-58-2026-11-30-confirmation",
        title: "Confirmer la participation et les modalités avec La Source (58 élèves)",
        completed: false,
        xp: 0,
      },
      {
        id: "games-la-source-58-2026-11-30-regroupement",
        title: "Approcher les écoles proposées et définir l'événement commun",
        completed: false,
        xp: 0,
      },
    ],
    dependencies: [],
    order: Math.max(0, ...state.missions.filter((m) => m.worldId === "vanier").map((m) => m.order)) + 1,
    planningState: "in_progress",
  };

  const missions = hasSchoolWorld && !state.missions.some((m) => m.id === missionId)
    ? [...state.missions, mission]
    : state.missions;

  const dailyActions = [...(state.dailyActions ?? [])];
  const tasks: DailyAction[] = [
    {
      id: "la-source-20261201-gabrielle",
      date: "2026-12-01",
      worldId: "vanier",
      status: "todo",
      order: 0,
      history: [],
      title: "Envoyer à Gabrielle Prévost le suivi La Source (58 élèves)",
      detail: "Brouillon Gmail créé le 30 novembre 2026, pas encore envoyé. Demander les coordonnées ou introductions pour environ cinq écoles primaires du CSS de la Capitale, près de Roger-Comtois. La Source a exprimé sa volonté de participer avec 58 élèves de 5e et 6e; contrat et financement non confirmés.",
    },
    {
      id: "centre-eastern-quebec-report",
      date: "2026-12-01",
      status: "waiting",
      order: 0,
      history: [],
      title: "Confirmer la nouvelle date de la rencontre Centre Eastern Québec",
      detail: "Rencontre initiale annulée puis reportée, selon le point du 30 novembre. Nouvelle date à confirmer; ne pas considérer la rencontre comme réalisée.",
    },
  ];
  for (const task of tasks) {
    if (dailyActions.some((action) => action.id === task.id)) continue;
    dailyActions.push({
      ...task,
      order: Math.max(0, ...dailyActions.filter((action) => action.date === task.date).map((action) => action.order)) + 1,
    });
  }
  return {
    ...state,
    missions,
    dailyActions,
    contentUpdates: [...(state.contentUpdates ?? []), LA_SOURCE_20261130_UPDATE],
  };
}
