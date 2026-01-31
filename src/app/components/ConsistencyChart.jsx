import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import { ACTIVITY_TYPES } from "../utils/activityTypes";

function ConsistencyChart({ user }) {
    const raw = JSON.parse(localStorage.getItem("levelup_activities") || "{}");
    const userData = raw[user.name] || {};

    const totalActivities = Object.keys(ACTIVITY_TYPES).length;

    const data = Object.keys(userData)
        .map((day) => {
            const completed = Object.keys(userData[day] || {}).length;
            return {
                day: `Day ${day}`,
                consistency: Math.round((completed / totalActivities) * 100),
            };
        })
        .sort((a, b) => Number(a.day.split(" ")[1]) - Number(b.day.split(" ")[1]));

    if (data.length === 0) {
        return (
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
                <h3 className="text-lg font-semibold mb-2">📊 Consistency</h3>
                <p className="text-slate-400">
                    Start completing daily actions to see consistency.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
            <h3 className="text-lg font-semibold mb-4">📊 Daily Consistency (%)</h3>

            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="day" stroke="#cbd5f5" />
                        <YAxis stroke="#cbd5f5" domain={[0, 100]} />
                        <Tooltip />
                        <Bar dataKey="consistency" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default ConsistencyChart;