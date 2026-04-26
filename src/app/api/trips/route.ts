import { NextRequest, NextResponse } from 'next/server';
import { createServerSideClient } from '@/lib/supabase-server';

interface TripCreateBody {
  flightNumber?: string;
  originIata: string;
  destIata: string;
  originTz: string;
  destTz: string;
  originLat: number;
  originLon: number;
  destLat: number;
  destLon: number;
  departureUtc: string;
  arrivalUtc: string;
  habitualBedLocal: string;
  habitualWakeLocal: string;
  chronotypeOffsetMinutes: number;
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSideClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: TripCreateBody = await request.json();

    const { data, error } = await supabase
      .from('trips')
      .insert({
        user_id: user.id,
        flight_number: body.flightNumber ?? null,
        flight_date: body.departureUtc.slice(0, 10),
        origin_iata: body.originIata,
        dest_iata: body.destIata,
        origin_tz: body.originTz,
        dest_tz: body.destTz,
        origin_lat: body.originLat,
        origin_lon: body.originLon,
        dest_lat: body.destLat,
        dest_lon: body.destLon,
        departure_utc: body.departureUtc,
        arrival_utc: body.arrivalUtc,
        habitual_bed_local: body.habitualBedLocal,
        habitual_wake_local: body.habitualWakeLocal,
        chronotype_offset_minutes: body.chronotypeOffsetMinutes,
        plan_cache: null,
      })
      .select('id')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ id: (data as { id: string }).id });
  } catch (err) {
    console.error('Error creating trip:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
