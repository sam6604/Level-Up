import { ACTIVITY_TYPES } from "./activityTypes";

const REQUIRED = Object.values(ACTIVITY_TYPES);

export function calculateStreak(userActivities) {
    let streak = 0;
    const days = Object.keys(userActivities)
        .map(Number)
        .sort((a, b) => b - a);

    for (let day of days) {
        const completed = Object.keys(userActivities[day] || {});
        const allDone = REQUIRED.every((a) => completed.includes(a));
        if (!allDone) break;
        streak++;
    }

    return streak;
}