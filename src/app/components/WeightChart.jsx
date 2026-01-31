import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import { useWeightStore } from "../store/weightStore";

function WeightChart({ user }) {
    const { getWeights } = useWeightStore(user);
    const weights = getWeights();

    const data = Object.keys(weights)
        .map((day) => ({
            day: `Day ${day}`,
            weight: weights[day],
        }))
        .sort((a, b) => Number(a.day.split(" ")[1]) - Number(b.day.split(" ")[1]));

    if (data.length < 2) {
        return (
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
                <h3 className="text-lg font-semibold mb-2">📈 Weight Progress</h3>
                <p className="text-slate-400">
                    Add weight for at least 2 days to see progress.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
            <h3 className="text-lg font-semibold mb-4">📈 Weight Progress</h3>

            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="day" stroke="#cbd5f5" />
                        <YAxis stroke="#cbd5f5" domain={["dataMin - 1", "dataMax + 1"]} />
                        <Tooltip />
                        <Line
                            type="monotone"
                            dataKey="weight"
                            stroke="#10b981"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default WeightChart;