"use client";

import { useState, useMemo } from "react";
import { getAllEvents } from "@/lib/eventsStore";
import EventCard from "@/components/EventCard";
import { trackEvent } from "@/lib/rudderstack";

const EVENT_TYPES = ["Tous", "Concert", "Festival", "Meetup", "Théâtre", "Sport"];

export default function EventsPage() {
  const allEvents = getAllEvents();
  const [typeFilter, setTypeFilter] = useState("Tous");
  const [cityFilter, setCityFilter] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "price">("date");

  // Extraire les villes uniques pour le filtre
  const cities = useMemo(
    () => ["", ...Array.from(new Set(allEvents.map((e) => e.city))).sort()],
    [allEvents]
  );

  const filteredEvents = useMemo(() => {
    let results = allEvents;

    if (typeFilter !== "Tous") {
      results = results.filter((e) => e.type === typeFilter);
    }

    if (cityFilter) {
      results = results.filter((e) => e.city === cityFilter);
    }

    results = [...results].sort((a, b) => {
      if (sortBy === "date") {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      const minA = Math.min(...a.priceCategories.map((c) => c.price));
      const minB = Math.min(...b.priceCategories.map((c) => c.price));
      return minA - minB;
    });

    return results;
  }, [allEvents, typeFilter, cityFilter, sortBy]);

  function handleTypeChange(type: string) {
    setTypeFilter(type);
    trackEvent("Events Filtered", { filter: "type", value: type });
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      {/* Page header */}
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Découvrir
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 mb-4">
          Tous les événements
        </h1>
        <p className="text-gray-500 max-w-xl">
          Concerts, festivals, meetups, spectacles... Trouvez votre prochain
          moment inoubliable.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 pb-10 border-b border-gray-200">
        {/* Type pills */}
        <div className="flex flex-wrap gap-2 flex-1">
          {EVENT_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                typeFilter === type
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* City + Sort */}
        <div className="flex gap-3">
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
          >
            <option value="">Toutes les villes</option>
            {cities
              .filter(Boolean)
              .map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "price")}
            className="px-4 py-2 text-sm border border-gray-200 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
          >
            <option value="date">Trier par date</option>
            <option value="price">Trier par prix</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-400 mb-6">
        {filteredEvents.length} événement{filteredEvents.length !== 1 ? "s" : ""}{" "}
        trouvé{filteredEvents.length !== 1 ? "s" : ""}
      </p>

      {/* Events grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg mb-4">Aucun événement trouvé</p>
          <button
            onClick={() => {
              setTypeFilter("Tous");
              setCityFilter("");
            }}
            className="text-sm text-accent hover:text-accent-hover transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
