import { getCurrentChallengeDay } from "../utils/dayEngine";
import ActionPanel from "../components/ActionPanel";
import HistoryPanel from "../components/HistoryPanel";
import StreakCard from "../components/StreakCard";
import Leaderboard from "../components/Leaderboard";
import WeightInput from "../components/WeightInput";
import WeightChart from "../components/WeightChart";
import ConsistencyChart from "../components/ConsistencyChart";

function DashboardPage({ user }) {
    const day = getCurrentChallengeDay();

    return (
        <div className="space-y-8">
            {/* TOP INFO CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-md">
                    <p className="text-sm text-slate-400">User</p>
                    <p className="text-lg font-semibold">{user.name}</p>
                </div>

                <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-md">
                    <p className="text-sm text-slate-400">Challenge Day</p>
                    <p className="text-lg font-semibold">Day {day}</p>
                </div>

                <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-md">
                    <StreakCard user={user} />
                </div>
            </div>

            {/* TODAY ACTIONS */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
                <ActionPanel user={user} />
            </div>

            {/* WEIGHT INPUT */}
            <WeightInput user={user} />

            {/* WEIGHT PROGRESS CHART */}
            <WeightChart user={user} />

            {/* CONSISTENCY CHART */}
            <ConsistencyChart user={user} />

            {/* LEADERBOARD */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
                <Leaderboard />
            </div>

            {/* HISTORY */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-md">
                <HistoryPanel user={user} />
            </div>
        </div>
    );
}

export default DashboardPage;