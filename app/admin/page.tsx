"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Неверный пароль");
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось войти");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-bg-alt py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-card p-6 md:p-8 border border-border">
        <div className="text-center mb-6 md:mb-8">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-accent/15 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7 md:w-8 md:h-8 text-accent" />
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-ink">Вход в админ-панель</h1>
          <p className="text-ink-light text-sm mt-2">Введите пароль для управления сайтом</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="Пароль"
              autoComplete="current-password"
              required
              className="w-full px-4 py-3 rounded-md bg-bg-alt border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm"
            />
            {error && <p className="text-red-500 text-sm mt-1 font-bold">{error}</p>}
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-ink hover:bg-ink/90 text-white font-bold py-3 rounded-md transition-colors disabled:opacity-70"
          >
            {isLoading ? "Проверка..." : "Войти"}
          </button>
        </form>
      </div>
    </main>
  );
}
