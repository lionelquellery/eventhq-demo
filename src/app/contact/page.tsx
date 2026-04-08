export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Contact
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 mb-8">
          Nous contacter
        </h1>
        <div className="space-y-6 text-gray-600 leading-relaxed mb-12">
          <p>
            Une question, une suggestion ou besoin d&apos;aide ? Notre équipe est à
            votre disposition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Email
            </h3>
            <p className="text-sm font-medium text-gray-900">
              contact@eventhq.fr
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Téléphone
            </h3>
            <p className="text-sm font-medium text-gray-900">
              +33 1 23 45 67 89
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Adresse
            </h3>
            <p className="text-sm font-medium text-gray-900">
              12 rue de la Paix, 75002 Paris
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Horaires
            </h3>
            <p className="text-sm font-medium text-gray-900">
              Lun–Ven, 9h–18h
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
