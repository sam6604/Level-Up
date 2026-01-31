/**
 * Notification Service (Browser-based)
 * Stable & production-safe
 */

export function requestNotificationPermission() {
    if (!("Notification" in window)) return;

    if (Notification.permission === "default") {
        Notification.requestPermission();
    }
}

export function sendNotification(title, body) {
    if (Notification.permission === "granted") {
        new Notification(title, { body });
    }
}

/**
 * Simple daily reminders (session-based)
 * Will later move to Service Worker / Firebase
 */
export function scheduleDailyReminders() {
    const now = new Date();

    // Morning reminder (6 AM)
    const morning = new Date();
    morning.setHours(6, 0, 0, 0);
    if (morning < now) morning.setDate(morning.getDate() + 1);

    // Night reminder (9:30 PM)
    const night = new Date();
    night.setHours(21, 30, 0, 0);
    if (night < now) night.setDate(night.getDate() + 1);

    setTimeout(() => {
        sendNotification(
            "🌅 Level-Up Morning",
            "Wake up. Eat clean. Train. Level up."
        );
    }, morning - now);

    setTimeout(() => {
        sendNotification(
            "🌙 Level-Up Night",
            "Wrap up your day. Study. Sleep early."
        );
    }, night - now);
}