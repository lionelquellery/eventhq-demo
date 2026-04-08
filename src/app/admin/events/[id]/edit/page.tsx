"use client";

import { use } from "react";
import Link from "next/link";
import { getEventById } from "@/lib/eventsStore";
import AdminEventForm from "@/components/AdminEventForm";

export default function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="py-16 text-center">
        <p className="text-gray-400 mb-4">Événement introuvable</p>
        <Link
          href="/admin/dashboard"
          className="text-sm font-medium text-accent hover:text-accent-hover"
        >
          ← Retour au dashboard
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
          Administration
        </p>
        <h1 className="text-2xl font-semibold text-gray-900">
          Modifier : {event.title}
        </h1>
      </div>
      <AdminEventForm existingEvent={event} />
    </>
  );
}
