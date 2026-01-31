import { useState } from "react";
import { useWeightStore } from "../store/weightStore";

function WeightInput({ user }) {
    const { getWeights, saveWeight } = useWeightStore(user);
    const weights = getWeights();

    const [value, setValue] = useState(weights[Object.keys(weights).pop()] || "");

    return (
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-md">
            <h3 className="text-lg font-semibold mb-3">⚖️ Daily Weight</h3>

            <div className="flex gap-3">
                <input
                    type="number"
                    step="0.1"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter weight (kg)"
                    className="flex-1 px-3 py-2 rounded bg-slate-900 border border-slate-700"
                />

                <button
                    onClick={() => value && saveWeight(value)}
                    className="px-4 py-2 rounded bg-emerald-500 hover:bg-emerald-600 font-semibold"
                >
                    Save
                </button>
            </div>
        </div>
    );
}

export default WeightInput;