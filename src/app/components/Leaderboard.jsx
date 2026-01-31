import { calculateStreak } from "../utils/streakEngine";

function Leaderboard() {
    const raw = JSON.parse(localStorage.getItem("levelup_activities") || "{}");

    const ranking = Object.entries(raw)
        .map(([user, data]) => ({
            user,
            streak: calculateStreak(data),
        }))
        .sort((a, b) => b.streak - a.streak);

    if (ranking.length === 0) return null;

    return (
        <div style={{ marginTop: 32 }}>
            <h3>🏆 Leaderboard</h3>
            {ranking.map((r, i) => (
                <p key={r.user}>
                    {i + 1}. {r.user} — {r.streak}🔥
                </p>
            ))}
        </div>
    );
}

export default Leaderboard;