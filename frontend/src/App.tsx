import { useEffect, useState } from "react";
import { fetchHealth } from "./api";

function App() {
  const [health, setHealth] = useState<{ status: string; service: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHealth()
      .then(setHealth)
      .catch(() => setError("Unable to reach backend"));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold mb-2">Spotify Telegram Companion</h1>
        <p className="text-lg text-slate-600 mb-6">Telegram Mini App for Spotify discovery</p>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Backend health</h2>
          {error ? (
            <p className="text-red-600">{error}</p>
          ) : health ? (
            <pre className="bg-slate-100 p-4 rounded text-sm">{JSON.stringify(health, null, 2)}</pre>
          ) : (
            <p>Loading health status...</p>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
