import config from "@/mvp.config.json";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur border-b border-gray-100 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-lg text-gray-900">{config.biz_name}</span>
          <Link
            href="/demo"
            className="px-4 py-1.5 rounded-full text-sm font-medium text-white"
            style={{ backgroundColor: config.primary_color }}
          >
            {config.cta_text}
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            {config.tagline}
          </h1>
          <p className="text-xl text-gray-500 mb-10">
            {config.description}
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/demo"
              className="px-8 py-3.5 rounded-full text-white font-semibold text-lg shadow-md hover:opacity-90 transition"
              style={{ backgroundColor: config.primary_color }}
            >
              {config.cta_text}
            </Link>
            <span className="text-sm text-gray-400">{config.cta_subtext}</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-14">
            なぜ {config.biz_name} か
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {config.features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">こんな方へ</h2>
          <p className="text-lg text-gray-600 leading-relaxed">{config.target}</p>
          <div
            className="mt-10 p-8 rounded-2xl text-left"
            style={{ backgroundColor: config.primary_color + "20" }}
          >
            <p className="text-gray-800 font-medium text-lg">{config.value_proposition}</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">料金</h2>
          <div className="bg-white rounded-2xl shadow-sm p-10">
            <div className="text-5xl font-bold mb-1" style={{ color: config.primary_color }}>
              {config.pricing.price}
            </div>
            <div className="text-gray-400 text-sm mb-8">{config.pricing.unit}</div>
            <ul className="text-left space-y-3 mb-10">
              {config.pricing.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <span style={{ color: config.primary_color }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/demo"
              className="block w-full py-3.5 rounded-full text-white font-semibold text-center hover:opacity-90 transition"
              style={{ backgroundColor: config.primary_color }}
            >
              {config.cta_text}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-gray-400 text-sm border-t border-gray-100">
        © {new Date().getFullYear()} {config.biz_name}. All rights reserved.
      </footer>
    </main>
  );
}
