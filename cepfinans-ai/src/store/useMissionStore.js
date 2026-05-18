import { create } from "zustand";
import {
    saveMissions,
    loadMissions,
    clearMissions,
} from "../services/missionStorageService";

function createMissionId(mission) {
    const baseText = `${mission.task}-${mission.points}`;
    return baseText
        .toLocaleLowerCase("tr-TR")
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9ğüşöçıİĞÜŞÖÇ-]/g, "")
        .slice(0, 80);
}

function normalizeMission(mission, index) {
    const task =
        typeof mission?.task === "string" && mission.task.trim().length > 0
            ? mission.task.trim()
            : "Bu hafta bir finansal alışkanlığını gözden geçir.";

    const points = Number.isFinite(Number(mission?.points))
        ? Number(mission.points)
        : 10;

    return {
        id: mission?.id || createMissionId({ task, points }) || `mission-${index}`,
        task,
        points,
        completed: Boolean(mission?.completed),
        createdAt: mission?.createdAt || new Date().toISOString(),
        source: mission?.source || "AI Finans Koçu",
    };
}

export const useMissionStore = create((set, get) => ({
    missions: loadMissions(),

    addMissions: (newMissions = []) => {
        const currentMissions = get().missions;

        const normalizedMissions = newMissions.map((mission, index) =>
            normalizeMission(mission, index)
        );

        const mergedMissions = [...currentMissions];

        normalizedMissions.forEach((mission) => {
            const alreadyExists = mergedMissions.some(
                (existingMission) =>
                    existingMission.task === mission.task ||
                    existingMission.id === mission.id
            );

            if (!alreadyExists) {
                mergedMissions.unshift(mission);
            }
        });

        saveMissions(mergedMissions);
        set({ missions: mergedMissions });
    },

    toggleMission: (missionId) => {
        const updatedMissions = get().missions.map((mission) =>
            mission.id === missionId
                ? {
                      ...mission,
                      completed: !mission.completed,
                      completedAt: !mission.completed
                          ? new Date().toISOString()
                          : null,
                  }
                : mission
        );

        saveMissions(updatedMissions);
        set({ missions: updatedMissions });
    },

    clearAllMissions: () => {
        clearMissions();
        set({ missions: [] });
    },

    getMissionStats: () => {
        const missions = get().missions;
        const totalPoints = missions.reduce(
            (total, mission) => total + Number(mission.points || 0),
            0
        );
        const earnedPoints = missions
            .filter((mission) => mission.completed)
            .reduce((total, mission) => total + Number(mission.points || 0), 0);

        return {
            totalMissions: missions.length,
            completedMissions: missions.filter((mission) => mission.completed)
                .length,
            totalPoints,
            earnedPoints,
        };
    },
}));