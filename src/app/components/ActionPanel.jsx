import { ACTIVITY_TYPES } from "../utils/activityTypes";
import { useActivityStore } from "../store/activityStore";

function ActionPanel({ user }) {
    const { logActivity, getTodayActivities } = useActivityStore(user);
    const todayActivities = getTodayActivities();

    const Button = ({ type, label }) => (
        <button
            onClick={() => logActivity(type)}
            disabled={!!todayActivities[type]}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition
        ${todayActivities[type]
                    ? "bg-emerald-500 text-white cursor-default"
                    : "bg-slate-700 hover:bg-slate-600"
                }`}
        >
            {label}
        </button>
    );

    return (
        <div>
            <h3 className="text-lg font-semibold mb-4">Today’s Actions</h3>

            <div className="flex flex-wrap gap-3">
                <Button type={ACTIVITY_TYPES.MORNING} label="🌅 Morning" />
                <Button type={ACTIVITY_TYPES.WORKOUT} label="🏋️ Workout" />
                <Button type={ACTIVITY_TYPES.DIET} label="🍽 Diet" />
                <Button type={ACTIVITY_TYPES.STUDY} label="📚 Study" />
                <Button type={ACTIVITY_TYPES.NIGHT} label="🌙 Night" />
            </div>
        </div>
    );
}

export default ActionPanel;