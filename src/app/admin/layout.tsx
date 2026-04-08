"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { isAuthenticated, logout } from "@/lib/auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const auth = isAuthenticated();
    setAuthed(auth);
    setChecking(false);

    // Redirige vers login si non authentifié (sauf si on est déjà sur /admin = login)
    if (!auth && pathname !== "/admin") {
      router.replace("/admin");
    }
  }, [pathname, router]);

  if (checking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-sm text-gray-400">Chargement...</p>
      </div>
    );
  }

  // Si on est sur /admin et pas authentifié, on affiche le contenu (= login page)
  if (!authed && pathname === "/admin") {
    return <>{children}</>;
  }

  if (!authed) {
    return null;
  }

  // Authentifié : afficher le layout admin complet
  return (
    <div className="min-h-[80vh]">
      {/* Admin navbar */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-14">
          <div className="flex items-center gap-6">
            <span className="text-sm font-semibold text-gray-900">
              Back Office
            </span>
            <nav className="flex items-center gap-4">
              <Link
                href="/admin/dashboard"
                className={`text-sm transition-colors ${
                  pathname === "/admin/dashboard"
                    ? "text-accent font-medium"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Événements
              </Link>
              <Link
                href="/admin/events/new"
                className={`text-sm transition-colors ${
                  pathname === "/admin/events/new"
                    ? "text-accent font-medium"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                + Créer
              </Link>
            </nav>
          </div>

          <button
            onClick={() => {
              logout();
              router.replace("/admin");
            }}
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
          >
            Déconnexion
          </button>
        </div>
      </div>

      {/* Admin content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">{children}</div>
    </div>
  );
}
