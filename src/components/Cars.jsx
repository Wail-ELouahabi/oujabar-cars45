import { useMemo, useState } from "react";
import { cars as carsData } from "../data/cars";

const WHATSAPP1 = "212634864302";
const wa = (msg) =>
  `https://wa.me/${WHATSAPP1}?text=${encodeURIComponent(msg)}`;

const categories = ["Tous", "SUV", "Berline", "Sport"];

export default function Cars() {
  const [cat, setCat] = useState("Tous");

  const cars = useMemo(() => {
    if (cat === "Tous") return carsData;
    return carsData.filter((c) => c.category === cat);
  }, [cat]);

  return (
    <section id="cars" className="mx-auto max-w-6xl px-4 py-14">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-bold text-white">Nos voitures</h2>
          <p className="mt-1 text-sm text-white/70">
            Choisis un modèle et réserve مباشرة على WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                cat === c
                  ? "bg-amber-400 text-black"
                  : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <div
            key={car.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <div className="relative">
              <img
                src={car.img}
                alt={car.name}
                className="h-52 w-full object-cover object-center transition group-hover:scale-[1.03]"
              />
              <div className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                {car.category}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">
                    {car.name}
                  </p>
                  <p className="mt-1 text-sm text-amber-300">
                    {car.price}
                  </p>
                </div>

                <a
                  href={wa(
                    `Salam, je veux réserver: ${car.name}. Ville: __ / Dates: __`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-400"
                >
                  Réserver
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {car.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
