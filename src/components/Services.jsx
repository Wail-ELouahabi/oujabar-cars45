export default function Services() {
  const items = [
    { title: "Livraison partout au Maroc", desc: "Aéroport, hôtel, domicile, ville de ton choix." },
    { title: "Service 24/24 - 7j/7", desc: "Support rapide + réservation instant." },
    { title: "Mariages & événements", desc: "Pack premium sur demande (voiture + chauffeur)." },
    { title: "Transferts VIP", desc: "Service VIP et confort maximal." },
  ];

  return (
    <section id="services" className="border-y border-white/10 bg-white/[0.03]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-white">Services</h2>
        <p className="mt-1 text-sm text-white/70">Expérience luxe, simple et rapide.</p>

        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-base font-semibold text-white">{it.title}</p>
              <p className="mt-2 text-sm text-white/70">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
