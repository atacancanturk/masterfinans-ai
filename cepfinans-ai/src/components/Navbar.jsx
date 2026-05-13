function Navbar() {
  return (
    <header className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-6 py-4 shadow-lg">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-finwise-green">
          CepFinans-AI
        </h1>
        <p className="text-sm text-finwise-muted">
          AI Powered Personal Finance Assistant
        </p>
      </div>

      <span className="rounded-full border border-finwise-green/40 bg-finwise-green/10 px-4 py-2 text-sm font-medium text-finwise-green">
        Hackathon MVP
      </span>
    </header>
  );
}

export default Navbar;