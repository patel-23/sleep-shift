import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createServerSideClient } from '@/lib/supabase-server';
import DeleteTripButton from '@/components/DeleteTripButton';

interface Trip {
  id: string;
  flight_number: string | null;
  origin_iata: string;
  dest_iata: string;
  departure_utc: string;
  created_at: string;
}

export default async function TripsPage() {
  const supabase = await createServerSideClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: trips, error } = await supabase
    .from('trips')
    .select('id, flight_number, origin_iata, dest_iata, departure_utc, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching trips:', error);
  }

  const tripList = (trips as Trip[] | null) ?? [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Trips</h1>
          <p className="text-gray-500 mt-1">Your jet lag plans</p>
        </div>
        <Link
          href="/trips/new"
          className="bg-teal-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-colors"
        >
          + New Trip
        </Link>
      </div>

      {tripList.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-6xl mb-4">✈️</div>
          <p className="text-xl font-medium text-gray-500">No trips yet</p>
          <p className="text-sm mt-2">Create your first trip to get a personalized jet lag plan</p>
          <Link
            href="/trips/new"
            className="inline-block mt-6 bg-teal-600 text-white px-6 py-2.5 rounded-full hover:bg-teal-700 transition-colors"
          >
            Create Your First Trip
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {tripList.map((trip) => {
            const depDate = new Date(trip.departure_utc).toLocaleDateString('en-US', {
              weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
            });
            return (
              <div
                key={trip.id}
                className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between hover:border-teal-300 transition-colors shadow-sm"
              >
                <Link href={`/trips/${trip.id}`} className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✈️</span>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {trip.origin_iata} → {trip.dest_iata}
                        {trip.flight_number && (
                          <span className="ml-2 text-sm text-teal-600 font-normal">
                            ({trip.flight_number})
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 mt-0.5">Departure: {depDate}</div>
                    </div>
                  </div>
                </Link>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/trips/${trip.id}`}
                    className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                  >
                    View Plan →
                  </Link>
                  <DeleteTripButton tripId={trip.id} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
