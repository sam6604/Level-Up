import { useState, useEffect } from "react";
import { getCurrentChallengeDay } from "../utils/dayEngine";

/**
 * Activity Store
 * Structure:
 * {
 *   userName: {
 *     dayNumber: {
 *       activityType: timestamp
 *     }
 *   }
 * }
 */
export function useActivityStore(user) {
    const [activities, setActivities] = useState({});

    useEffect(() => {
        if (!user) return;

        const raw = localStorage.getItem("levelup_activities");
        if (raw) {
            setActivities(JSON.parse(raw));
        }
    }, [user]);

    const save = (data) => {
        localStorage.setItem("levelup_activities", JSON.stringify(data));
        setActivities(data);
    };

    const logActivity = (type) => {
        const day = getCurrentChallengeDay();
        const userKey = user.name;

        const updated = { ...activities };

        if (!updated[userKey]) updated[userKey] = {};
        if (!updated[userKey][day]) updated[userKey][day] = {};

        updated[userKey][day][type] = new Date().toISOString();

        save(updated);
    };

    const getTodayActivities = () => {
        const day = getCurrentChallengeDay();
        return activities?.[user.name]?.[day] || {};
    };

    return {
        logActivity,
        getTodayActivities,
    };
}