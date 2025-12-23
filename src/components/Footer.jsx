export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">OUJABAR_CARS45</span>
          </p>

          <p className="text-sm text-white/60">
            Location de voiture de luxe — Maroc
          </p>

          <p className="text-sm text-white/60">
            Built by{" "}
            <span className="font-semibold text-white">
              Wail Elouahabi
            </span>{" "}
            ·{" "}
            <a
              href="mailto:lynixagency@gmail.com"
              className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
            >
              lynixagency@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
