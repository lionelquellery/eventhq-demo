"use client";

import { useState } from "react";
import Link from "next/link";
import { getAllEvents, deleteEvent, type EventData } from "@/lib/eventsStore";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AdminDashboard() {
  const [events, setEvents] = useState<EventData[]>(getAllEvents);
  const [deleting, setDeleting] = useState<string | null>(null);

  function handleDelete(id: string) {
    if (deleting === id) {
      // Deuxième clic = confirmation
      deleteEvent(id);
      setEvents(getAllEvents());
      setDeleting(null);
    } else {
      // Premier clic = demande de confirmation
      setDeleting(id);
    }
  }

  return (
    <>
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
            Administration
          </p>
          <h1 className="text-2xl font-semibold text-gray-900">
            Tous les événements
          </h1>
        </div>
        <Link
          href="/admin/events/new"
          className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors"
        >
          + Nouvel événement
        </Link>
      </div>

      <p className="text-sm text-gray-400 mb-4">
        {events.length} événement{events.length !== 1 ? "s" : ""}
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Événement
              </th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Type
              </th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Ville
              </th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Date
              </th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Capacité
              </th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {events.map((event) => (
              <tr key={event.id} className="group">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={event.imageUrl}
                      alt=""
                      className="w-10 h-10 rounded object-cover"
                    />
                    <span className="text-sm font-medium text-gray-900">
                      {event.title}
                    </span>
                  </div>
                </td>
                <td className="py-4">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                    {event.type}
                  </span>
                </td>
                <td className="py-4 text-sm text-gray-600">{event.city}</td>
                <td className="py-4 text-sm text-gray-600">
                  {formatDate(event.date)}
                </td>
                <td className="py-4 text-sm text-gray-600">
                  {event.capacity}
                </td>
                <td className="py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/events/${event.id}/edit`}
                      className="text-xs font-medium text-accent hover:text-accent-hover transition-colors"
                    >
                      Modifier
                    </Link>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className={`text-xs font-medium transition-colors cursor-pointer ${
                        deleting === event.id
                          ? "text-red-600"
                          : "text-gray-400 hover:text-red-500"
                      }`}
                    >
                      {deleting === event.id ? "Confirmer" : "Supprimer"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {events.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400 mb-4">Aucun événement</p>
          <Link
            href="/admin/events/new"
            className="text-sm font-medium text-accent hover:text-accent-hover"
          >
            Créer votre premier événement →
          </Link>
        </div>
      )}
    </>
  );
}
