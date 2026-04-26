import { NextRequest, NextResponse } from 'next/server';
import { getFlightProvider } from '@/lib/flight';

export async function POST(request: NextRequest) {
  try {
    const { flightNumber, date } = await request.json() as { flightNumber: string; date: string };

    if (!flightNumber || !date) {
      return NextResponse.json({ error: 'flightNumber and date are required' }, { status: 400 });
    }

    const provider = getFlightProvider();
    const result = await provider.lookup(flightNumber, date);

    if (!result) {
      return NextResponse.json({ error: 'Flight not found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error('Flight lookup error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
