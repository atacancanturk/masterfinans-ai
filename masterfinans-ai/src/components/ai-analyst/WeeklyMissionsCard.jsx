import { useEffect } from "react";
import { useMissionStore } from "../../store/useMissionStore";

function WeeklyMissionsCard({ missions = [], mode = "ai-response" }) {
    const storedMissions = useMissionStore((state) => state.missions);
    const addMissions = useMissionStore((state) => state.addMissions);
    const toggleMission = useMissionStore((state) => state.toggleMission);

    useEffect(() => {
        if (mode === "ai-response" && Array.isArray(missions) && missions.length > 0) {
            addMissions(missions);
        }
    }, [missions, mode, addMissions]);

    const visibleMissions =
        mode === "store"
            ? storedMissions
            : Array.isArray(missions) && missions.length > 0
              ? missions.map((mission, index) => {
                    const storedMission = storedMissions.find(
                        (item) =>
                            item.task === mission.task ||
                            String(item.id) === String(mission.id)
                    );

                    return storedMission || {
                        ...mission,
                        id: mission.id || `mission-${index + 1}`,
                        completed: Boolean(mission.completed),
                    };
                })
              : [];

    const safeMissions = Array.isArray(visibleMissions) ? visibleMissions : [];

    const totalPoints = safeMissions.reduce(
        (total, mission) => total + Number(mission.points || 0),
        0
    );

    const earnedPoints = safeMissions
        .filter((mission) => mission.completed)
        .reduce((total, mission) => total + Number(mission.points || 0), 0);

    const completedCount = safeMissions.filter(
        (mission) => mission.completed
    ).length;

    const progressPercentage =
        safeMissions.length === 0
            ? 0
            : (completedCount / safeMissions.length) * 100;

    if (safeMissions.length === 0) {
        return null;
    }

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Haftalık Görevler
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        AI Finans Koçu, finansal alışkanlıklarını geliştirmek için
                        küçük ve uygulanabilir görevler önerir. İşaretlenen görevler
                        localStorage üzerinde saklanır.
                    </p>
                </div>

                <div className="rounded-2xl border border-finwise-green/30 bg-finwise-green/10 px-4 py-3 text-right">
                    <p className="text-xs text-slate-400">Kazanılan puan</p>
                    <p className="mt-1 text-xl font-bold text-finwise-green">
                        {earnedPoints} / {totalPoints}
                    </p>
                </div>
            </div>

            <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                        Tamamlanan görev: {completedCount}/{safeMissions.length}
                    </span>

                    <span className="font-semibold text-slate-300">
                        %{progressPercentage.toFixed(0)}
                    </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                        className="h-full rounded-full bg-finwise-green transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                    />
                </div>
            </div>

            <div className="mt-5 space-y-3">
                {safeMissions.map((mission, index) => {
                    const missionId = mission.id || `mission-${index + 1}`;
                    const isCompleted = Boolean(mission.completed);

                    return (
                        <label
                            key={missionId}
                            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                                isCompleted
                                    ? "border-finwise-green/40 bg-finwise-green/10"
                                    : "border-slate-800 bg-slate-900/60 hover:border-finwise-green/30"
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={isCompleted}
                                onChange={() => toggleMission(missionId)}
                                className="mt-1 h-4 w-4 accent-green-500"
                            />

                            <div className="flex-1">
                                <p
                                    className={`text-sm font-semibold ${
                                        isCompleted
                                            ? "text-finwise-green line-through decoration-finwise-green/70"
                                            : "text-white"
                                    }`}
                                >
                                    {mission.task ||
                                        "Bu hafta küçük bir finansal alışkanlığı gözden geçir."}
                                </p>

                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                    <span className="rounded-full border border-slate-700 px-2 py-1 text-xs text-slate-400">
                                        +{Number(mission.points || 0)} puan
                                    </span>

                                    {mission.source && (
                                        <span className="rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-2 py-1 text-xs text-finwise-blue">
                                            {mission.source}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </label>
                    );
                })}
            </div>
        </div>
    );
}

export default WeeklyMissionsCard;