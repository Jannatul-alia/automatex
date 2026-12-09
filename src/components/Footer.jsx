const LINKS = ['Features', 'Agents', 'Pricing', 'Blog', 'Request a Demo', 'Terms', 'Privacy Policy'];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-950 to-indigo-950 text-slate-300 py-14 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-8">
        <div>
          <div className="font-bold text-white text-lg">AutomateX</div>
          <p className="text-sm mt-2 max-w-xs">Build, deploy and monitor AI agents for your team.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-16 gap-y-2 text-sm">
          {LINKS.map((l) => <a key={l} href="#home" className="hover:text-white">{l}</a>)}
        </div>
      </div>
      <p className="max-w-6xl mx-auto mt-10 text-xs opacity-60">© 2026 AutomateX. Created for assignment.</p>
    </footer>
  );
}
