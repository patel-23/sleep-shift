import { NextRequest, NextResponse } from 'next/server';
import { createServerSideClient } from '@/lib/supabase-server';
import { generatePlan, TripPlanInput, PlanDay } from '@/lib/prc';
import { generateICS } from '@/lib/ics';

interface TripRow {
  id: string;
  flight_number: string | null;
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

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createServerSideClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: tripData, error } = await supabase
    .from('trips')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !tripData) {
    return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
  }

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
  }

  const icsContent = generateICS(
    { id: trip.id, flightNumber: trip.flight_number ?? '' },
    plan
  );

  return new NextResponse(icsContent, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="sleepshift.ics"',
    },
  });
}
