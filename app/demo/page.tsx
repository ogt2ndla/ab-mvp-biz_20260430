"use client";

import config from "@/mvp.config.json";
import { useState } from "react";
import Link from "next/link";

export default function DemoPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/core", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      setResult(data.output ?? JSON.stringify(data, null, 2));
    } catch {
      setResult("エラーが発生しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur border-b border-gray-100 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-gray-900">{config.biz_name}</Link>
          <span className="text-sm text-gray-400">デモ</span>
        </div>
      </nav>

      <div className="pt-28 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{config.demo.title}</h1>
          <p className="text-gray-500 mb-10">{config.demo.description}</p>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                className="w-full border border-gray-200 rounded-xl p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 resize-none"
                style={{ "--tw-ring-color": config.primary_color } as React.CSSProperties}
                rows={4}
                placeholder={config.demo.input_placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-full py-3.5 rounded-full text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
                style={{ backgroundColor: config.primary_color }}
              >
                {loading ? "処理中..." : config.demo.button_text}
              </button>
            </form>

            {result && (
              <div className="mt-8 p-6 rounded-xl bg-gray-50 border border-gray-100">
                <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wider">結果</p>
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{result}</p>
              </div>
            )}
          </div>

          <p className="text-center text-gray-400 text-sm mt-8">
            これはデモ環境です。実際のサービスでは本番APIに接続されます。
          </p>
        </div>
      </div>
    </main>
  );
}
