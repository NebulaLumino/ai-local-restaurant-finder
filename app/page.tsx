"use client";
import { useState } from "react";

const CUISINES = ["Local/Traditional", "Seafood", "Street Food", "Fine Dining", "Vegetarian/Vegan", "Regional Specialty"];
const BUDGETS = ["Budget ($)", "Moderate ($$)", "Mid-Range ($$$)", "Luxury ($$$$)"];
const PREFERENCES = ["Romantic Dinner", "Family-Friendly", "Solo Traveler", "Group/Celebration", "Quiet & Intimate", "Lively & Social"];

export default function Home() {
  const [city, setCity] = useState("");
  const [cuisine, setCuisine] = useState(CUISINES[0]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [preferences, setPreferences] = useState(PREFERENCES[0]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city, cuisine, budget, preferences }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");
      setResult(data.result || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 text-cyan-400">🍽️ Local Restaurant Finder</h1>
          <p className="text-gray-400 text-lg">Discover authentic local spots, avoid tourist traps</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Lisbon, Mexico City, Bangkok"
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Cuisine</label>
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition appearance-none"
              >
                {CUISINES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition appearance-none"
              >
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Vibe</label>
              <select
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition appearance-none"
              >
                {PREFERENCES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⚙️</span>
                Finding local spots...
              </>
            ) : (
              "🍴 Find Local Restaurants"
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">Local Restaurant Guide</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
