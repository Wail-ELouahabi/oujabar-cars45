import { useEffect, useRef } from "react";
import logo from "../assets/logo.png";

const WHATSAPP1 = "212634864302";
const WHATSAPP2 = "212666236723";

const wa = (num, msg) =>
  `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

export default function Hero3D() {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMove = (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;

      const rx = ((y / r.height) - 0.5) * -10;
      const ry = ((x / r.width) - 0.5) * 12;

      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const reset = () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", reset);
    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-red-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-10 h-[420px] w-[420px] rounded-full bg-amber-400/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Service 24/24 • 7j/7 — Livraison partout au Maroc
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            Location de voiture de luxe au Maroc
          </h1>

          <p className="mt-4 max-w-xl text-base text-white/70">
            Réservation rapide sur WhatsApp. Mariages, événements, transferts VIP.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={wa(WHATSAPP1, "Salam, je veux réserver une voiture. Ville + Dates + Modèle ?")}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-black hover:bg-amber-300"
            >
              Réserver WhatsApp (1)
            </a>

            <a
              href={wa(WHATSAPP2, "Bonjour, je veux un devis. Ville + Dates + Modèle ?")}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Demander Devis (2)
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/60">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">SUV • Berline • Sport</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Livraison aéroport</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Chauffeur sur demande</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-red-500/20 via-transparent to-amber-400/10 blur-2xl" />

          <div
            ref={cardRef}
            className="group relative rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl transition-transform duration-150 will-change-transform"
          >
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_55%)] opacity-60" />

            <div className="mx-auto flex max-w-sm items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-3 rounded-full bg-red-500/20 blur-xl" />
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-amber-300/30 to-red-500/20 blur-md" />
                <div className="relative rounded-full border border-white/15 bg-black/60 p-4">
                  <img
                    src={logo}
                    alt="OUJABAR CARS"
                    className="h-40 w-40 rounded-full object-cover"
                    style={{
                      filter:
                        "drop-shadow(0 18px 25px rgba(0,0,0,.55)) drop-shadow(0 0 22px rgba(245,158,11,.20))",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm font-semibold text-white">OUJABAR_CARS45</p>
              <p className="mt-1 text-sm text-white/70">
                Premium rental • Livraison partout MA
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm font-bold text-white">24/24</p>
                  <p className="text-xs text-white/60">Service</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm font-bold text-white">VIP</p>
                  <p className="text-xs text-white/60">Clients</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm font-bold text-white">Maroc</p>
                  <p className="text-xs text-white/60">Livraison</p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-white/50">
              Bouge la souris sur la carte (3D)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
