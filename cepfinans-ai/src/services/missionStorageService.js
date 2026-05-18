const MISSION_STORAGE_KEY = "masterfinans-ai-weekly-missions";

export function saveMissions(missions) {
    try {
        localStorage.setItem(MISSION_STORAGE_KEY, JSON.stringify(missions));
    } catch (error) {
        console.error("Weekly missions could not be saved:", error);
    }
}

export function loadMissions() {
    try {
        const storedMissions = localStorage.getItem(MISSION_STORAGE_KEY);

        if (!storedMissions) {
            return [];
        }

        return JSON.parse(storedMissions);
    } catch (error) {
        console.error("Weekly missions could not be loaded:", error);
        return [];
    }
}

export function clearMissions() {
    try {
        localStorage.removeItem(MISSION_STORAGE_KEY);
    } catch (error) {
        console.error("Weekly missions could not be cleared:", error);
    }
}