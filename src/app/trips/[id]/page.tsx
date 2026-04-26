import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { createServerSideClient } from '@/lib/supabase-server';
import { generatePlan, TripPlanInput, PlanDay } from '@/lib/prc';
import DayCard from '@/components/DayCard';

interface TripRow {
  id: string;
  flight_number: string | null;
  origin_iata: string;
  dest_iata: string;
  origin_tz: string;
  dest_tz: string;
  origin_lat: number;
  origin_lon: number;
  dest_lat: number;
  dest_lon: number;
  departure_utc: string;
  arrival_utc: string;
  habitual_bed_local: string;
  habitual_wake_local: string;
  chronotype_offset_minutes: number;
  plan_cache: PlanDay[] | null;
}

export default async function TripPlanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSideClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: tripData, error } = await supabase
    .from('trips')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !tripData) notFound();

  const trip = tripData as TripRow;

  let plan: PlanDay[] = trip.plan_cache ?? [];

  if (!trip.plan_cache || trip.plan_cache.length === 0) {
    const input: TripPlanInput = {
      originTz: trip.origin_tz,
      destTz: trip.dest_tz,
      originLat: trip.origin_lat,
      originLon: trip.origin_lon,
      destLat: trip.dest_lat,
      destLon: trip.dest_lon,
      departureUtc: trip.departure_utc,
      arrivalUtc: trip.arrival_utc,
      habitualBedLocal: trip.habitual_bed_local,
      habitualWakeLocal: trip.habitual_wake_local,
      chronotypeOffsetMinutes: trip.chronotype_offset_minutes,
    };

    plan = generatePlan(input);

    await supabase
      .from('trips')
      .update({ plan_cache: plan })
      .eq('id', id);
  }

  const depDate = new Date(trip.departure_utc).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const depDateStr = trip.departure_utc.slice(0, 10);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link href="/trips" className="text-teal-600 hover:text-teal-700 text-sm mb-4 inline-block">
          ← Back to trips
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {trip.origin_iata} → {trip.dest_iata}
            </h1>
            {trip.flight_number && (
              <p className="text-teal-600 font-medium mt-1">Flight {trip.flight_number}</p>
            )}
            <p className="text-gray-500 text-sm mt-1">Departure: {depDate}</p>
          </div>
          <a
            href={`/api/trips/${id}/ics`}
            className="bg-teal-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-colors text-center whitespace-nowrap"
          >
            📅 Export Calendar (.ics)
          </a>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-8 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-400 rounded"></div>
          <span className="text-gray-600">Seek Light</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-400 rounded"></div>
          <span className="text-gray-600">Avoid Light</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-indigo-400 rounded"></div>
          <span className="text-gray-600">Sleep</span>
        </div>
      </div>

      {/* Day cards */}
      <div className="space-y-6">
        {plan.map((day) => {
          const d = new Date(`${day.date}T12:00:00Z`);
          const diff = Math.round((d.getTime() - new Date(`${depDateStr}T12:00:00Z`).getTime()) / 86400000);
          let dayLabel: string;
          if (diff < 0) dayLabel = `D${diff} (Pre-departure)`;
          else if (diff === 0) dayLabel = 'D0 (Departure Day)';
          else dayLabel = `D+${diff} (Post-arrival)`;

          return <DayCard key={day.date} day={day} dayLabel={dayLabel} />;
        })}
      </div>
    </div>
  );
}
