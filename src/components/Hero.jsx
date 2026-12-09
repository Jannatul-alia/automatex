import { useTyping } from '../hooks';
import { WORDS } from '../data';

export default function Hero() {
  const word = useTyping(WORDS);

  return (
    <section id="home" className="hero-bg pt-40 pb-24 text-center px-4">
      <span className="reveal inline-block text-xs bg-white/70 border rounded-full px-4 py-1 mb-6">
        AI-Powered autonomous agents
      </span>
      <h1 className="reveal text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
        Build smarter AI agents<br />
        that <span className="text-indigo-600 cursor">{word}</span>
      </h1>
      <p className="reveal mt-6 max-w-xl mx-auto text-slate-600">
        Define the goal, connect your workflows, and let agents do the work while you focus on decisions that matter.
      </p>
      <div className="reveal mt-8 flex gap-3 justify-center">
        <a href="#pricing" className="bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">Start free trial</a>
        <a href="#agents" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">Browse templates</a>
      </div>
    </section>
  );
}
