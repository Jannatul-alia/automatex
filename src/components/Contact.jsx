import { useState } from 'react';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (email.includes('@')) setSent(true);
  };

  return (
    <section id="contact" className="hero-bg py-24 px-4 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold">Build your first agent today.</h2>
      <p className="mt-4 text-slate-600">Pick a template, connect your tools, and deploy with guardrails.</p>
      {sent ? (
        <p className="mt-8 text-green-600 font-semibold">Thanks! We will reply shortly. ✓</p>
      ) : (
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="flex-1 px-4 py-3 rounded-xl border outline-none focus:ring-2 ring-indigo-400"
          />
          <button onClick={handleSubmit} className="bg-slate-900 text-white px-6 py-3 rounded-xl">Get started</button>
        </div>
      )}
    </section>
  );
}
