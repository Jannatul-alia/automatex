import { useState } from 'react';
import { AGENTS, CHAT } from '../data';

export default function Agents() {
  const [i, setI] = useState(0);
  const agent = AGENTS[i];

  return (
    <section id="agents" className="bg-slate-50 py-24 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm text-indigo-600 font-semibold">Agent library</p>
          <h2 className="text-4xl font-extrabold mt-2">Prebuilt agent templates</h2>
          <div className="mt-8 p-6 bg-white rounded-2xl shadow">
            <h3 className="text-2xl font-bold">{agent.name} template</h3>
            <p className="text-slate-600 mt-2">{agent.desc}</p>
            <div className="mt-6 flex gap-3">
              <button className="bg-slate-900 text-white px-5 py-2 rounded-lg">Create agent</button>
              <button onClick={() => setI((i + AGENTS.length - 1) % AGENTS.length)} className="border px-4 py-2 rounded-lg">‹ Prev</button>
              <button onClick={() => setI((i + 1) % AGENTS.length)} className="border px-4 py-2 rounded-lg">Next ›</button>
            </div>
          </div>
        </div>

        <div className="bg-slate-950 rounded-3xl p-6 shadow-2xl">
          <div className="flex gap-2 mb-4">
            <i className="w-3 h-3 rounded-full bg-red-400" />
            <i className="w-3 h-3 rounded-full bg-yellow-400" />
            <i className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-auto text-xs text-green-400">● Live</span>
          </div>
          <div className="space-y-3">
            {CHAT.map((m, k) => (
              <div
                key={k}
                className={'max-w-[85%] text-sm px-4 py-3 rounded-2xl ' + (m.from === 'user' ? 'bg-indigo-600 text-white ml-auto' : 'bg-slate-800 text-slate-200')}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
