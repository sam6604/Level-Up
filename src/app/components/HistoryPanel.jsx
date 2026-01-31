import { useActivityStore } from "../store/activityStore";

function HistoryPanel({ user }) {
    const { activities } = JSON.parse(
        localStorage.getItem("levelup_activities") || "{}"
    );

    const userData = activities?.[user.name] || {};
    const days = Object.keys(userData)
        .map(Number)
        .sort((a, b) => b - a); // latest first

    if (days.length === 0) {
        return <p>No history yet. Start logging actions.</p>;
    }

    return (
        <div style={{ marginTop: 32 }}>
            <h3>📅 Your History</h3>

            {days.map((day) => (
                <div
                    key={day}
                    style={{
                        background: "#1e293b",
                        padding: 12,
                        marginBottom: 10,
                        borderRadius: 6,
                    }}
                >
                    <strong>Day {day}</strong>

                    <ul style={{ marginTop: 8 }}>
                        {Object.keys(userData[day]).map((activity) => (
                            <li key={activity}>{activity}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export default HistoryPanel;