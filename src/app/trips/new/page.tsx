import TripForm from '@/components/TripForm';

export default function NewTripPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">New Trip</h1>
        <p className="text-gray-500 mt-1">Create a personalized jet lag plan for your upcoming flight</p>
      </div>
      <TripForm />
    </div>
  );
}
