import dayjs from "dayjs";
import { CHALLENGE_CONFIG } from "./challengeConfig";

/**
 * Returns current challenge day (Day 1, Day 2, ...)
 * Safe, predictable, production-ready
 */
export function getCurrentChallengeDay() {
    const start = dayjs(CHALLENGE_CONFIG.START_DATE);
    const today = dayjs();

    const diff = today.diff(start, "day");
    return diff >= 0 ? diff + 1 : 0;
}