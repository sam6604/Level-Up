import { useEffect } from "react";
import DashboardPage from "../pages/DashboardPage";
import Login from "../components/Login";
import { useUserStore } from "../store/userStore";
import {
    requestNotificationPermission,
    scheduleDailyReminders,
} from "../services/notificationService";

function AppLayout() {
    const { user, login, logout } = useUserStore();

    useEffect(() => {
        requestNotificationPermission();
        scheduleDailyReminders();
    }, []);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
            {/* HEADER */}
            <header className="border-b border-slate-700">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold">🔥 Level-Up</h1>
                        <p className="text-sm text-slate-400">
                            Discipline • Health • Growth
                        </p>
                    </div>

                    {user && (
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-slate-300">{user.name}</span>
                            <button
                                onClick={logout}
                                className="px-3 py-1 text-xs rounded bg-red-500 hover:bg-red-600"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </header>

            {/* MAIN */}
            <main className="flex-1 px-4 sm:px-6 py-6">
                <div className="max-w-6xl mx-auto">
                    {!user ? (
                        <Login onLogin={login} />
                    ) : (
                        <DashboardPage user={user} />
                    )}
                </div>
            </main>
        </div>
    );
}

export default AppLayout;