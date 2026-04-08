import Link from "next/link";

const FOOTER_LINKS = {
  Plateforme: [
    { href: "/events", label: "Événements" },
    { href: "/about", label: "À propos" },
    { href: "/contact", label: "Contact" },
  ],
  Légal: [
    { href: "#", label: "Mentions légales" },
    { href: "#", label: "CGV" },
    { href: "#", label: "Politique de confidentialité" },
  ],
};

const SOCIAL_LINKS = [
  { href: "#", label: "Twitter" },
  { href: "#", label: "Instagram" },
  { href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="text-lg font-semibold tracking-tight">
                EventHQ
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La plateforme premium pour découvrir et réserver vos événements
              préférés.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Suivez-nous
            </h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; 2026 EventHQ. Tous droits réservés.
          </p>
          <p className="text-xs text-gray-500">
            contact@eventhq.fr &middot; +33 1 23 45 67 89
          </p>
        </div>
      </div>
    </footer>
  );
}
