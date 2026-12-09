import { useState } from 'react';
import { FAQ } from '../data';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 px-4 max-w-3xl mx-auto">
      <p className="text-center text-sm text-indigo-600 font-semibold">Need help?</p>
      <h2 className="text-center text-4xl font-extrabold mt-2 mb-10">Frequently asked questions</h2>
      {FAQ.map((f, k) => (
        <div key={k} className="border-b py-4">
          <button className="w-full flex justify-between font-semibold text-left" onClick={() => setOpen(open === k ? -1 : k)}>
            {f.q}
            <span>{open === k ? '−' : '+'}</span>
          </button>
          {open === k && <p className="text-slate-600 mt-2 text-sm">{f.a}</p>}
        </div>
      ))}
    </section>
  );
}
