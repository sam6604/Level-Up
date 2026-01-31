import { calculateStreak } from "../utils/streakEngine";

function StreakCard({ user }) {
    const raw = JSON.parse(localStorage.getItem("levelup_activities") || "{}");
    const userData = raw[user.name] || {};
    const streak = calculateStreak(userData);

    return (
        <div style={{ marginTop: 20 }}>
            <h3>🔥 Current Streak</h3>
            <p style={{ fontSize: 24 }}>{streak} days</p>
        </div>
    );
}

export default StreakCard;