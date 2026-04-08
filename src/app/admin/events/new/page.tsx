import AdminEventForm from "@/components/AdminEventForm";

export default function NewEventPage() {
  return (
    <>
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
          Administration
        </p>
        <h1 className="text-2xl font-semibold text-gray-900">
          Nouvel événement
        </h1>
      </div>
      <AdminEventForm />
    </>
  );
}
