import { useState } from 'react';
import { NAV } from '../data';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur rounded-2xl shadow-lg px-5 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-bold text-lg">
          <span className="w-8 h-8 rounded-lg bg-slate-900 text-white grid place-items-center">A</span>
          AutomateX
        </a>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {NAV.map((n) => (
            <a key={n} href={'#' + n.toLowerCase()} className="hover:text-indigo-600 transition">{n}</a>
          ))}
        </nav>
        <a href="#contact" className="hidden md:block bg-slate-900 text-white text-sm px-5 py-2 rounded-lg hover:bg-indigo-600 transition">
          Get started
        </a>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-4 flex flex-col gap-3">
          {NAV.map((n) => (
            <a key={n} onClick={() => setOpen(false)} href={'#' + n.toLowerCase()}>{n}</a>
          ))}
        </div>
      )}
    </header>
  );
}
