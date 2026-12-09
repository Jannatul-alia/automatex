import { FEATURES } from '../data';

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 max-w-6xl mx-auto">
      <p className="text-sm text-indigo-600 font-semibold">Platform capabilities</p>
      <h2 className="text-4xl md:text-5xl font-extrabold mt-2 max-w-2xl">Everything you need for reliable agents</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-2xl border p-6 bg-gradient-to-br from-white to-indigo-50 hover:-translate-y-2 hover:shadow-xl transition">
            <div className="text-3xl">{f.icon}</div>
            <h3 className="font-bold mt-4">{f.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
