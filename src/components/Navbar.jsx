import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#top" className="flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <img src={logo} alt="logo" className="h-full w-full object-cover" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">OUJABAR_CARS45</p>
            <p className="text-xs text-white/60">Location de voiture de luxe</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          <a className="text-sm text-white/70 hover:text-white" href="#cars">Voitures</a>
          <a className="text-sm text-white/70 hover:text-white" href="#services">Services</a>
          <a className="text-sm text-white/70 hover:text-white" href="#faq">FAQ</a>
          <a className="text-sm text-white/70 hover:text-white" href="#contact">Contact</a>
        </nav>

        <a
          className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-300"
          href="#contact"
        >
          Réserver
        </a>
      </div>
    </header>
  );
}
