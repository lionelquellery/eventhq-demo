"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { getAllEvents, type EventData } from "@/lib/eventsStore";
import { trackTicketPurchase } from "@/lib/rudderstack";
import EventCard from "@/components/EventCard";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const allEvents = getAllEvents();
  const event = allEvents.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-32 text-center">
        <h1 className="text-4xl font-light text-gray-900 mb-4">
          Événement introuvable
        </h1>
        <p className="text-gray-500 mb-8">
          Cet événement n&apos;existe pas ou a été supprimé.
        </p>
        <Link
          href="/events"
          className="text-sm font-medium text-accent hover:text-accent-hover"
        >
          ← Retour aux événements
        </Link>
      </div>
    );
  }

  return <EventDetailContent event={event} allEvents={allEvents} />;
}

function EventDetailContent({
  event,
  allEvents,
}: {
  event: EventData;
  allEvents: EventData[];
}) {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [purchased, setPurchased] = useState(false);

  const similarEvents = useMemo(
    () =>
      allEvents
        .filter((e) => e.id !== event.id && (e.type === event.type || e.city === event.city))
        .slice(0, 3),
    [allEvents, event]
  );

  const category = event.priceCategories[selectedCategory];
  const total = category.price * quantity;

  function handlePurchase() {
    const ticketId = `TKT-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    trackTicketPurchase({
      eventId: event.id,
      ticketId,
      revenue: total,
      eventName: event.title,
      category: category.name,
      quantity,
    });
    setPurchased(true);
  }

  return (
    <>
      {/* Hero image */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-10 pb-12">
          <Link
            href="/events"
            className="inline-flex items-center text-sm text-white/70 hover:text-white mb-6 transition-colors"
          >
            ← Retour aux événements
          </Link>
          <span className="block px-4 py-1.5 text-xs font-medium uppercase tracking-wider bg-white/15 backdrop-blur-sm text-white rounded-full w-fit mb-4">
            {event.type}
          </span>
          <h1 className="text-4xl md:text-6xl font-light text-white tracking-tight">
            {event.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* Meta */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Date", value: formatDate(event.date) },
                { label: "Heure", value: event.time },
                { label: "Lieu", value: event.venue },
                { label: "Ville", value: event.city },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-gray-900">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <hr className="border-gray-200" />

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                À propos
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* Infos pratiques */}
            {event.highlights && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Infos pratiques
                </h2>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {event.highlights}
                  </p>
                </div>
              </div>
            )}

            {/* Capacity */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Capacité : {event.capacity} places</span>
              <span>&middot;</span>
              <span>
                {event.priceCategories.reduce((a, c) => a + c.available, 0)}{" "}
                places restantes
              </span>
            </div>
          </div>

          {/* Right: Ticket purchase */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-gray-200 rounded-lg p-6 space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Acheter un billet
              </h3>

              {purchased ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🎉</div>
                  <p className="text-lg font-semibold text-gray-900 mb-2">
                    Réservation confirmée !
                  </p>
                  <p className="text-sm text-gray-500">
                    {quantity} billet{quantity > 1 ? "s" : ""} {category.name}{" "}
                    pour {event.title}
                  </p>
                </div>
              ) : (
                <>
                  {/* Category selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Catégorie
                    </label>
                    <div className="space-y-2">
                      {event.priceCategories.map((cat, i) => (
                        <button
                          key={cat.name}
                          onClick={() => setSelectedCategory(i)}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm rounded-md border transition-colors cursor-pointer ${
                            selectedCategory === i
                              ? "border-accent bg-accent-light text-accent"
                              : "border-gray-200 text-gray-700 hover:border-gray-300"
                          }`}
                        >
                          <span className="font-medium">{cat.name}</span>
                          <span>
                            {cat.price === 0 ? "Gratuit" : `${cat.price} €`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Quantité
                    </label>
                    <div className="flex items-center border border-gray-200 rounded-md">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
                      >
                        −
                      </button>
                      <span className="flex-1 text-center text-sm font-medium">
                        {quantity}
                      </span>
                      <button
                        onClick={() =>
                          setQuantity(Math.min(category.available, quantity + 1))
                        }
                        className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-xs text-gray-400">
                      {category.available} places disponibles
                    </p>
                  </div>

                  {/* Total + CTA */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-gray-500">Total</span>
                      <span className="text-2xl font-semibold text-gray-900">
                        {total === 0 ? "Gratuit" : `${total} €`}
                      </span>
                    </div>
                    <button
                      onClick={handlePurchase}
                      className="w-full py-3.5 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors cursor-pointer"
                    >
                      Réserver maintenant
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Similar events */}
      {similarEvents.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <h2 className="text-2xl font-light tracking-tight text-gray-900 mb-10">
              Événements similaires
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarEvents.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
