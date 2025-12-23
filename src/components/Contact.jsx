import { useState } from "react";

const WHATSAPP1 = "212634864302";
const wa = (msg) => `https://wa.me/${WHATSAPP1}?text=${encodeURIComponent(msg)}`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    car: "",
    from: "",
    to: "",
    note: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const msg =
      `Réservation OUJABAR_CARS45\n` +
      `Nom: ${form.name}\nTéléphone: ${form.phone}\nVille: ${form.city}\n` +
      `Voiture: ${form.car}\nDates: ${form.from} -> ${form.to}\n` +
      `Note: ${form.note || "-"}`;

    window.open(wa(msg), "_blank");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-2xl font-bold text-white">Contact & Réservation</h2>
          <p className="mt-2 text-sm text-white/70">
            Remplis le formulaire et tu vas être redirigé vers WhatsApp مباشرة.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5 text-sm text-white/70">
            <p className="font-semibold text-white">Téléphones:</p>
            <p className="mt-1">📞 0634864302</p>
            <p>📞 0666236723</p>
            <p className="mt-3">📍 Livraison partout au Maroc</p>
            <p>⏱️ Service 24/24 • 7/7</p>
          </div>
        </div>

        <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-white/5 p-7">
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Nom" name="name" value={form.name} onChange={onChange} />
            <Input label="Téléphone" name="phone" value={form.phone} onChange={onChange} />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Input label="Ville" name="city" value={form.city} onChange={onChange} />
            <Input label="Voiture souhaitée" name="car" value={form.car} onChange={onChange} />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Input label="Date début" name="from" type="date" value={form.from} onChange={onChange} />
            <Input label="Date fin" name="to" type="date" value={form.to} onChange={onChange} />
          </div>

          <div className="mt-4">
            <label className="text-sm text-white/70">Note</label>
            <textarea
              name="note"
              value={form.note}
              onChange={onChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-sm text-white outline-none focus:border-amber-400/60"
              rows="4"
              placeholder="Ex: Livraison aéroport, chauffeur, heure..."
            />
          </div>

          <button
            className="mt-6 w-full rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-black hover:bg-amber-300"
            type="submit"
          >
            Envoyer sur WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm text-white/70">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-sm text-white outline-none focus:border-amber-400/60"
      />
    </div>
  );
}
