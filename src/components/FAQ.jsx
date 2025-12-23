const faqs = [
  { q: "Comment réserver ?", a: "Envoie Ville + Dates + Modèle sur WhatsApp et on confirme rapidement." },
  { q: "Livraison dans quelles villes ?", a: "Partout au Maroc (Casablanca, Rabat, Tanger, Marrakech, Agadir...)." },
  { q: "Caution & documents ?", a: "Carte d’identité/passeport + permis. Caution حسب السيارة." },
  { q: "Chauffeur disponible ?", a: "Oui, sur demande (service VIP)." },
];

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold text-white">FAQ</h2>
      <p className="mt-1 text-sm text-white/70">Questions fréquentes.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 open:bg-white/10"
          >
            <summary className="cursor-pointer text-base font-semibold text-white">
              {f.q}
            </summary>
            <p className="mt-3 text-sm text-white/70">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
