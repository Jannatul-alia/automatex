import { useState } from 'react';
import { PLANS } from '../data';

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 px-4 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold">Simple, scalable pricing</h2>
      <div className="mt-6 inline-flex bg-slate-100 rounded-full p-1 text-sm">
        <button onClick={() => setYearly(false)} className={'px-5 py-2 rounded-full ' + (!yearly ? 'bg-white shadow' : '')}>Monthly</button>
        <button onClick={() => setYearly(true)} className={'px-5 py-2 rounded-full ' + (yearly ? 'bg-white shadow' : '')}>
          Yearly <span className="ml-1 text-xs bg-green-500 text-white px-2 rounded-full">20% off</span>
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={'rounded-3xl p-8 text-white hover:-translate-y-2 transition ' + (p.hot ? 'bg-gradient-to-b from-indigo-500 to-indigo-700 shadow-2xl' : 'bg-slate-900')}
          >
            <h3 className="text-xl font-bold">{p.name} plan</h3>
            <p className="text-sm opacity-80 mt-1">{p.text}</p>
            <div className="text-5xl font-extrabold mt-6">
              ${yearly ? p.y : p.m}<span className="text-base font-normal opacity-70">/mo</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              {p.items.map((x) => <li key={x}>✓ {x}</li>)}
            </ul>
            <button className="mt-8 w-full bg-white text-slate-900 py-3 rounded-xl font-semibold">Choose {p.name}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
