import { getCurrentChallengeDay } from "../utils/dayEngine";

export function useWeightStore(user) {
    const key = `levelup_weights_${user.name}`;

    const getWeights = () => {
        return JSON.parse(localStorage.getItem(key) || "{}");
    };

    const saveWeight = (weight) => {
        const day = getCurrentChallengeDay();
        const data = getWeights();
        data[day] = Number(weight);
        localStorage.setItem(key, JSON.stringify(data));
    };

    return {
        getWeights,
        saveWeight,
    };
}