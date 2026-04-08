"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createEvent,
  updateEvent,
  type EventData,
  type PriceCategory,
} from "@/lib/eventsStore";

const EVENT_TYPES = ["Concert", "Festival", "Meetup", "Théâtre", "Sport"];

const EMPTY_CATEGORY: PriceCategory = { name: "", price: 0, available: 0 };

interface Props {
  existingEvent?: EventData;
}

export default function AdminEventForm({ existingEvent }: Props) {
  const router = useRouter();
  const isEdit = !!existingEvent;

  const [title, setTitle] = useState(existingEvent?.title ?? "");
  const [description, setDescription] = useState(existingEvent?.description ?? "");
  const [date, setDate] = useState(existingEvent?.date ?? "");
  const [time, setTime] = useState(existingEvent?.time ?? "");
  const [city, setCity] = useState(existingEvent?.city ?? "");
  const [venue, setVenue] = useState(existingEvent?.venue ?? "");
  const [type, setType] = useState(existingEvent?.type ?? EVENT_TYPES[0]);
  const [imageUrl, setImageUrl] = useState(existingEvent?.imageUrl ?? "");
  const [capacity, setCapacity] = useState(existingEvent?.capacity ?? 100);
  const [highlights, setHighlights] = useState(existingEvent?.highlights ?? "");
  const [priceCategories, setPriceCategories] = useState<PriceCategory[]>(
    existingEvent?.priceCategories ?? [{ ...EMPTY_CATEGORY }]
  );

  function updateCategory(index: number, field: keyof PriceCategory, value: string | number) {
    setPriceCategories((prev) =>
      prev.map((cat, i) => (i === index ? { ...cat, [field]: value } : cat))
    );
  }

  function addCategory() {
    setPriceCategories((prev) => [...prev, { ...EMPTY_CATEGORY }]);
  }

  function removeCategory(index: number) {
    setPriceCategories((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const eventData = {
      title,
      description,
      date,
      time,
      city,
      venue,
      type,
      imageUrl,
      capacity,
      highlights,
      priceCategories: priceCategories.filter((c) => c.name.trim() !== ""),
    };

    if (isEdit && existingEvent) {
      updateEvent(existingEvent.id, eventData);
    } else {
      createEvent(eventData);
    }

    router.push("/admin/dashboard");
  }

  const inputClass =
    "w-full px-4 py-3 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
      {/* Informations principales */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-gray-900 mb-4">
          Informations générales
        </legend>

        <div>
          <label className={labelClass}>Titre</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Nom de l'événement"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
            placeholder="Décrivez l'événement..."
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Heure</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Ville</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              placeholder="Paris"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Lieu / Salle</label>
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              required
              placeholder="Le Dock des Suds"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={inputClass}
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Capacité</label>
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              min={1}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>URL de l&apos;image</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Infos pratiques</label>
          <textarea
            value={highlights}
            onChange={(e) => setHighlights(e.target.value)}
            rows={3}
            placeholder="Accès, horaires, parking, restauration..."
            className={inputClass}
          />
        </div>
      </fieldset>

      {/* Catégories de prix */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-gray-900 mb-4">
          Catégories de prix
        </legend>

        {priceCategories.map((cat, i) => (
          <div key={i} className="flex items-end gap-3">
            <div className="flex-1">
              <label className={labelClass}>Nom</label>
              <input
                type="text"
                value={cat.name}
                onChange={(e) => updateCategory(i, "name", e.target.value)}
                placeholder="Standard"
                className={inputClass}
              />
            </div>
            <div className="w-28">
              <label className={labelClass}>Prix (€)</label>
              <input
                type="number"
                value={cat.price}
                onChange={(e) => updateCategory(i, "price", Number(e.target.value))}
                min={0}
                className={inputClass}
              />
            </div>
            <div className="w-28">
              <label className={labelClass}>Places</label>
              <input
                type="number"
                value={cat.available}
                onChange={(e) =>
                  updateCategory(i, "available", Number(e.target.value))
                }
                min={0}
                className={inputClass}
              />
            </div>
            {priceCategories.length > 1 && (
              <button
                type="button"
                onClick={() => removeCategory(i)}
                className="px-3 py-3 text-sm text-red-400 hover:text-red-600 transition-colors cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={addCategory}
          className="text-sm text-accent hover:text-accent-hover transition-colors cursor-pointer"
        >
          + Ajouter une catégorie
        </button>
      </fieldset>

      {/* Submit */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="px-8 py-3 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors cursor-pointer"
        >
          {isEdit ? "Enregistrer les modifications" : "Créer l'événement"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/dashboard")}
          className="px-8 py-3 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
