import Link from "next/link";
import type { EventData } from "@/lib/eventsStore";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getMinPrice(event: EventData): number {
  return Math.min(...event.priceCategories.map((c) => c.price));
}

export default function EventCard({ event }: { event: EventData }) {
  const minPrice = getMinPrice(event);

  return (
    <Link href={`/events/${event.id}`} className="group block">
      <article className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-gray-300">
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden img-zoom">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500"
          />
          <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-white/90 backdrop-blur-sm rounded-full text-gray-700">
            {event.type}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
            <time>{formatDate(event.date)}</time>
            <span>&middot;</span>
            <span>{event.city}</span>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-accent transition-colors">
            {event.title}
          </h3>

          <p className="text-sm text-gray-500 mb-4 line-clamp-2">
            {event.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">
              {minPrice === 0 ? "Gratuit" : `À partir de ${minPrice} €`}
            </span>
            <span className="text-xs text-gray-400">{event.venue}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
