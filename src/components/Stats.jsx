import { useEffect, useRef, useState } from 'react';
import { useCounter } from '../hooks';
import { STATS } from '../data';

function Stat({ n, l }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  // Start counting when the stat scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.4 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const target = parseInt(n.replace(/\D/g, ''), 10);
  const suffix = n.replace(/[\d,]/g, '');
  const value = useCounter(target, seen);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-extrabold grad-text">{value.toLocaleString()}{suffix}</div>
      <p className="mt-2 text-sm text-slate-400">{l}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-slate-950 py-20 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
        {STATS.map((s) => <Stat key={s.l} {...s} />)}
      </div>
    </section>
  );
}
