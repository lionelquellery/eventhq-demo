/**
 * eventsStore – "Base de données" JSON dans le navigateur
 *
 * Ce module gère la persistance des événements dans localStorage.
 *
 * FONCTIONNEMENT :
 * - Au premier chargement, si aucune donnée n'existe dans localStorage,
 *   le store est initialisé avec des données de démonstration (SEED_EVENTS).
 * - Toutes les opérations CRUD (create, read, update, delete) modifient
 *   le tableau JSON en mémoire puis le sauvegardent dans localStorage
 *   sous la clé "eventsDb".
 * - Le site public et le back-office admin lisent depuis la même source,
 *   garantissant la synchronisation après rechargement.
 */

// ============================================================
// TYPES
// ============================================================

export interface PriceCategory {
  name: string;       // ex: "Standard", "VIP", "Early Bird"
  price: number;      // prix en euros
  available: number;  // nombre de places restantes
}

export interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;        // format ISO: "2026-06-15"
  time: string;        // ex: "20:00"
  city: string;
  venue: string;
  type: string;        // ex: "Concert", "Festival", "Meetup", "Théâtre", "Sport"
  priceCategories: PriceCategory[];
  imageUrl: string;
  capacity: number;
  highlights?: string; // détails complémentaires (accès, horaires, etc.)
}

// ============================================================
// CLÉ LOCALSTORAGE
// ============================================================

const STORAGE_KEY = "eventsDb";

// ============================================================
// DONNÉES DE DÉMONSTRATION (SEED)
// Injectées au premier chargement si localStorage est vide.
// ============================================================

const SEED_EVENTS: EventData[] = [
  {
    id: "evt_001",
    title: "Nuit Électronique",
    description: "Une soirée immersive de musique électronique avec les meilleurs DJs de la scène française et internationale. Lights shows, mapping vidéo et ambiance underground dans un lieu d'exception.",
    date: "2026-06-20",
    time: "22:00",
    city: "Paris",
    venue: "Le Dock des Suds",
    type: "Concert",
    priceCategories: [
      { name: "Early Bird", price: 25, available: 50 },
      { name: "Standard", price: 45, available: 300 },
      { name: "VIP", price: 90, available: 50 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=600&fit=crop",
    capacity: 400,
    highlights: "Ouverture des portes à 21h. Bar sur place. Accès métro ligne 6, station Quai de la Gare. Parking payant à proximité.",
  },
  {
    id: "evt_002",
    title: "Jazz au Jardin",
    description: "Un festival de jazz en plein air dans les jardins de la Villa Méditerranée. Trois scènes, food trucks gastronomiques et vue sur la mer.",
    date: "2026-07-12",
    time: "18:00",
    city: "Marseille",
    venue: "Villa Méditerranée",
    type: "Festival",
    priceCategories: [
      { name: "Jour", price: 35, available: 200 },
      { name: "Pass 2 jours", price: 60, available: 150 },
      { name: "VIP Lounge", price: 120, available: 30 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&h=600&fit=crop",
    capacity: 380,
    highlights: "Festival sur 2 jours (12-13 juillet). Accès bus ligne 82. Restauration sur place. Chaises et plaids autorisés.",
  },
  {
    id: "evt_003",
    title: "Tech Connect Lyon",
    description: "Le meetup tech incontournable de la région lyonnaise. Conférences, ateliers pratiques et networking autour de l'IA, du web et du cloud.",
    date: "2026-05-08",
    time: "09:00",
    city: "Lyon",
    venue: "H7 – Lyon Confluence",
    type: "Meetup",
    priceCategories: [
      { name: "Gratuit", price: 0, available: 100 },
      { name: "Workshop Premium", price: 15, available: 40 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=600&fit=crop",
    capacity: 140,
    highlights: "Accueil café dès 8h30. Workshops à 14h. Afterwork networking à 18h. Tramway T1 arrêt Confluence.",
  },
  {
    id: "evt_004",
    title: "Le Lac des Cygnes",
    description: "Le ballet classique par excellence, interprété par la compagnie nationale de danse dans une mise en scène contemporaine époustouflante.",
    date: "2026-09-15",
    time: "20:30",
    city: "Bordeaux",
    venue: "Grand Théâtre de Bordeaux",
    type: "Théâtre",
    priceCategories: [
      { name: "Balcon", price: 40, available: 80 },
      { name: "Orchestre", price: 65, available: 120 },
      { name: "Loge Privée", price: 150, available: 10 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop",
    capacity: 210,
    highlights: "Durée : 2h30 avec entracte. Vestiaire gratuit. Tramway ligne C arrêt Grand Théâtre. Parking Tourny à 200m.",
  },
  {
    id: "evt_005",
    title: "Electronica Open Air",
    description: "Le plus grand festival de musique électronique en plein air du sud de la France. 4 scènes, 40 artistes, 2 jours de fête non-stop.",
    date: "2026-08-22",
    time: "14:00",
    city: "Nice",
    venue: "Parc Phoenix",
    type: "Festival",
    priceCategories: [
      { name: "Pass 1 jour", price: 55, available: 500 },
      { name: "Pass 2 jours", price: 95, available: 400 },
      { name: "VIP All Access", price: 180, available: 60 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&h=600&fit=crop",
    capacity: 960,
    highlights: "Camping disponible sur place. Navettes gratuites depuis la gare Nice-Ville. Food court avec 15 stands.",
  },
  {
    id: "evt_006",
    title: "Marathon de Toulouse",
    description: "42 km à travers la Ville Rose. Parcours historique passant par le Capitole, la Garonne et le Canal du Midi.",
    date: "2026-10-04",
    time: "08:00",
    city: "Toulouse",
    venue: "Place du Capitole",
    type: "Sport",
    priceCategories: [
      { name: "Marathon", price: 50, available: 2000 },
      { name: "Semi-Marathon", price: 30, available: 1500 },
      { name: "10 km", price: 15, available: 3000 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=1200&h=600&fit=crop",
    capacity: 6500,
    highlights: "Retrait dossards le 03/10 au Village Marathon. Ravitaillements tous les 5 km. Métro ligne A arrêt Capitole.",
  },
  {
    id: "evt_007",
    title: "Nantes Comedy Club",
    description: "Une soirée de stand-up avec 5 humoristes montants de la scène française. Rires garantis dans une ambiance intime et décontractée.",
    date: "2026-06-05",
    time: "21:00",
    city: "Nantes",
    venue: "Le Lieu Unique",
    type: "Concert",
    priceCategories: [
      { name: "Standard", price: 20, available: 150 },
      { name: "Front Row", price: 35, available: 20 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1200&h=600&fit=crop",
    capacity: 170,
    highlights: "Bar et restauration légère sur place. Tramway ligne 1 arrêt Duchesse Anne. Interdit aux moins de 16 ans.",
  },
  {
    id: "evt_008",
    title: "Salon de l'Illustration",
    description: "Rencontrez les plus grands illustrateurs et graphistes. Dédicaces, workshops créatifs et expositions originales sur 3000m².",
    date: "2026-11-20",
    time: "10:00",
    city: "Paris",
    venue: "Palais de Tokyo",
    type: "Meetup",
    priceCategories: [
      { name: "Entrée", price: 12, available: 500 },
      { name: "Pass Workshop", price: 35, available: 100 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&h=600&fit=crop",
    capacity: 600,
    highlights: "Ouvert de 10h à 19h. Métro ligne 9 station Iéna. Librairie et boutique sur place. Gratuit pour les moins de 12 ans.",
  },
];

// ============================================================
// OPÉRATIONS CRUD
// ============================================================

/**
 * Lit le JSON depuis localStorage.
 * Si rien n'existe, initialise avec les données de démonstration.
 */
function readFromStorage(): EventData[] {
  if (typeof window === "undefined") return SEED_EVENTS;

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    // Première visite : on injecte les données de démonstration
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS));
    return SEED_EVENTS;
  }

  try {
    return JSON.parse(raw) as EventData[];
  } catch {
    // Si le JSON est corrompu, on réinitialise avec les données de démonstration
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS));
    return SEED_EVENTS;
  }
}

/**
 * Écrit le tableau d'événements dans localStorage.
 */
function writeToStorage(events: EventData[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

// ============================================================
// API PUBLIQUE
// ============================================================

/** Récupère tous les événements */
export function getAllEvents(): EventData[] {
  return readFromStorage();
}

/** Récupère un événement par son id */
export function getEventById(id: string): EventData | undefined {
  return readFromStorage().find((e) => e.id === id);
}

/** Crée un nouvel événement et l'ajoute à la base */
export function createEvent(event: Omit<EventData, "id">): EventData {
  const events = readFromStorage();
  const newEvent: EventData = {
    ...event,
    id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
  };
  events.push(newEvent);
  writeToStorage(events);
  return newEvent;
}

/** Met à jour un événement existant (par son id) */
export function updateEvent(id: string, updates: Partial<EventData>): EventData | null {
  const events = readFromStorage();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null;

  events[index] = { ...events[index], ...updates, id }; // l'id ne peut pas changer
  writeToStorage(events);
  return events[index];
}

/** Supprime un événement par son id */
export function deleteEvent(id: string): boolean {
  const events = readFromStorage();
  const filtered = events.filter((e) => e.id !== id);
  if (filtered.length === events.length) return false; // rien supprimé

  writeToStorage(filtered);
  return true;
}

/** Réinitialise la base avec les données de démonstration */
export function resetToSeedData(): void {
  writeToStorage(SEED_EVENTS);
}
