import { useState } from "react";

function Login({ onLogin }) {
    const [name, setName] = useState("");

    return (
        <div className="max-w-md mx-auto mt-20 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-2">Welcome to Level-Up</h2>
            <p className="text-slate-400 mb-4">
                Enter your name to start the challenge
            </p>

            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 mb-4"
            />

            <button
                onClick={() => name && onLogin(name)}
                className="w-full py-2 rounded bg-emerald-500 hover:bg-emerald-600 font-semibold"
            >
                Start Level-Up
            </button>
        </div>
    );
}

export default Login;