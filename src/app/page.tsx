"use client";

import Link from "next/link";
import { getAllEvents } from "@/lib/eventsStore";
import EventCard from "@/components/EventCard";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const STATS = [
  { value: "50+", label: "Événements par mois" },
  { value: "120k", label: "Billets vendus" },
  { value: "35", label: "Villes couvertes" },
  { value: "98%", label: "Clients satisfaits" },
];

const FEATURES = [
  {
    title: "Réservation instantanée",
    description:
      "Choisissez votre catégorie, payez en ligne et recevez votre billet en quelques secondes.",
    icon: "⚡",
  },
  {
    title: "Événements vérifiés",
    description:
      "Chaque événement est vérifié par notre équipe pour garantir une expérience de qualité.",
    icon: "✓",
  },
  {
    title: "Remboursement facile",
    description:
      "Changement de plan ? Annulez jusqu'à 48h avant et recevez un remboursement complet.",
    icon: "↩",
  },
];

export default function HomePage() {
  const events = getAllEvents();

  // Featured event: closest upcoming event
  const now = new Date();
  const upcoming = events
    .filter((e) => new Date(e.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const featured = upcoming[0] || events[0];
  const upcomingEvents = upcoming.slice(1, 5);
  const minPrice = featured
    ? Math.min(...featured.priceCategories.map((c) => c.price))
    : 0;

  return (
    <>
      {/* ==============================
          HERO — Événement principal
          ============================== */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={featured.imageUrl}
            alt={featured.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        </div>

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-end pb-20">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 text-xs font-medium uppercase tracking-wider bg-white/15 backdrop-blur-sm text-white rounded-full mb-6">
              {featured.type} &middot; {featured.city}
            </span>
            <h1 className="text-5xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-4">
              {featured.title}
            </h1>
            <p className="text-lg text-white/70 mb-2">
              {formatDate(featured.date)} &middot; {featured.time} &middot;{" "}
              {featured.venue}
            </p>
            <p className="text-base text-white/60 mb-8 max-w-lg">
              {featured.description}
            </p>
            <div className="flex items-center gap-4">
              <Link
                href={`/events/${featured.id}`}
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors"
              >
                Acheter un billet
                <span className="text-white/60">
                  {minPrice === 0 ? "Gratuit" : `dès ${minPrice} €`}
                </span>
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center px-8 py-4 text-sm font-medium text-white border border-white/30 rounded-md hover:bg-white/10 transition-colors"
              >
                Voir tous les événements
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          PROCHAINS ÉVÉNEMENTS
          ============================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                À venir
              </p>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900">
                Prochains événements
              </h2>
            </div>
            <Link
              href="/events"
              className="hidden md:inline-flex text-sm font-medium text-accent hover:text-accent-hover transition-colors"
            >
              Tout voir →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map((event, i) => (
              <div
                key={event.id}
                className={`animate-fade-in-up-delay-${Math.min(i + 1, 3)}`}
              >
                <EventCard event={event} />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/events"
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              Voir tous les événements →
            </Link>
          </div>
        </div>
      </section>

      {/* ==============================
          POURQUOI NOTRE PLATEFORME
          ============================== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Pourquoi EventHQ
            </p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900">
              L&apos;expérience simplifiée
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-light text-accent text-2xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          HIGHLIGHTS / CHIFFRES CLÉS
          ============================== */}
      <section className="py-24 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              En chiffres
            </p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">
              Des milliers de fans nous font confiance
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-light text-accent mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          TESTIMONIALS
          ============================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Témoignages
            </p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900">
              Ce qu&apos;en disent nos utilisateurs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "J'ai trouvé mon billet pour le festival en 2 clics. L'interface est magnifique, fluide et simple.",
                name: "Marie L.",
                role: "Fan de festivals",
              },
              {
                quote:
                  "En tant qu'organisateur, la plateforme est un vrai gain de temps. Gestion facile et résultats rapides.",
                name: "Thomas R.",
                role: "Organisateur d'événements",
              },
              {
                quote:
                  "Le meilleur site pour trouver des événements près de chez soi. Recommandé à tous mes amis !",
                name: "Sophie D.",
                role: "Passionnée de spectacles",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-gray-50 rounded-lg p-8"
              >
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          CTA FINAL
          ============================== */}
      <section className="py-24 bg-accent text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
            Prêt à vivre votre prochain événement ?
          </h2>
          <p className="text-white/70 mb-8">
            Parcourez notre sélection et réservez votre place en quelques
            secondes.
          </p>
          <Link
            href="/events"
            className="inline-flex items-center px-8 py-4 text-sm font-medium bg-white text-accent rounded-md hover:bg-gray-100 transition-colors"
          >
            Explorer les événements
          </Link>
        </div>
      </section>
    </>
  );
}
