'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DateTime } from 'luxon';
import { searchAirports, getAirport, Airport } from '@/lib/airports';
import { FlightInfo } from '@/lib/flight';
import { createClient } from '@/lib/supabase-browser';

interface FormData {
  flightNumber: string;
  flightDate: string;
  originIata: string;
  destIata: string;
  departureLocal: string;
  arrivalLocal: string;
  habitualBedLocal: string;
  habitualWakeLocal: string;
  chronotypeOffsetMinutes: number;
}

function AirportSearch({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (iata: string) => void;
}) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<Airport[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value && !query) {
      const ap = getAirport(value);
      if (ap) setQuery(`${ap.iata} — ${ap.city}`);
    }
  }, [value, query]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleInput = (v: string) => {
    setQuery(v);
    if (v.length > 0) {
      setResults(searchAirports(v));
      setOpen(true);
    } else {
      setResults([]);
      setOpen(false);
    }
  };

  const handleSelect = (ap: Airport) => {
    setQuery(`${ap.iata} — ${ap.city}`);
    onChange(ap.iata);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type="text"
        value={query}
        onChange={(e) => handleInput(e.target.value)}
        onFocus={() => query && setOpen(true)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
        placeholder="Search airport (e.g. JFK, London, Tokyo)"
      />
      {open && results.length > 0 && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {results.map((ap) => (
            <button
              key={ap.iata}
              type="button"
              onClick={() => handleSelect(ap)}
              className="w-full text-left px-3 py-2 text-sm hover:bg-teal-50 flex items-center gap-2"
            >
              <span className="font-mono font-semibold text-teal-600 w-10">{ap.iata}</span>
              <span className="text-gray-700">{ap.city}, {ap.country}</span>
              <span className="text-gray-400 text-xs truncate">{ap.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TripForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [step2Error, setStep2Error] = useState('');

  const [form, setForm] = useState<FormData>({
    flightNumber: '',
    flightDate: '',
    originIata: '',
    destIata: '',
    departureLocal: '',
    arrivalLocal: '',
    habitualBedLocal: '23:00',
    habitualWakeLocal: '07:00',
    chronotypeOffsetMinutes: 0,
  });

  const setField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFlightLookup = async () => {
    if (!form.flightNumber || !form.flightDate) {
      setLookupError('Enter flight number and date first');
      return;
    }
    setLookupLoading(true);
    setLookupError('');
    try {
      const res = await fetch('/api/flight-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flightNumber: form.flightNumber, date: form.flightDate }),
      });
      if (res.ok) {
        const data = await res.json() as FlightInfo;
        setForm((prev) => ({
          ...prev,
          originIata: data.origin,
          destIata: data.destination,
          departureLocal: data.departureLocal,
          arrivalLocal: data.arrivalLocal,
        }));
        setStep(2);
      } else {
        setLookupError('Flight not found. Please enter details manually.');
        setStep(2);
      }
    } catch {
      setLookupError('Lookup failed. Please enter details manually.');
      setStep(2);
    }
    setLookupLoading(false);
  };

  // Convert a naive local datetime string (YYYY-MM-DDTHH:MM) to UTC ISO string
  // using the IANA timezone of the given airport
  const toUtcIso = (localDatetime: string, iata: string): string => {
    const ap = getAirport(iata);
    const tz = ap?.tz ?? 'UTC';
    const dt = DateTime.fromISO(localDatetime, { zone: tz });
    if (!dt.isValid) return DateTime.now().toUTC().toISO() ?? new Date().toISOString();
    return dt.toUTC().toISO() ?? new Date().toISOString();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    setSubmitError('');

    const originAp = getAirport(form.originIata);
    const destAp = getAirport(form.destIata);

    if (!originAp || !destAp) {
      setSubmitError('Invalid airport codes. Please search and select from the dropdown.');
      setSubmitLoading(false);
      return;
    }

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.push('/login');
      return;
    }

    const departureUtc = toUtcIso(form.departureLocal, form.originIata);
    const arrivalUtc = toUtcIso(form.arrivalLocal, form.destIata);

    try {
      const res = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          flightNumber: form.flightNumber || undefined,
          originIata: form.originIata,
          destIata: form.destIata,
          originTz: originAp.tz,
          destTz: destAp.tz,
          originLat: originAp.lat,
          originLon: originAp.lon,
          destLat: destAp.lat,
          destLon: destAp.lon,
          departureUtc,
          arrivalUtc,
          habitualBedLocal: form.habitualBedLocal,
          habitualWakeLocal: form.habitualWakeLocal,
          chronotypeOffsetMinutes: form.chronotypeOffsetMinutes,
        }),
      });

      if (!res.ok) {
        const err = await res.json() as { error: string };
        setSubmitError(err.error || 'Failed to create trip');
        setSubmitLoading(false);
        return;
      }

      const { id } = await res.json() as { id: string };
      router.push(`/trips/${id}`);
    } catch {
      setSubmitError('Failed to create trip. Please try again.');
      setSubmitLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-2 text-sm">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                step === s
                  ? 'bg-teal-600 text-white'
                  : step > s
                  ? 'bg-teal-200 text-teal-700'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {s}
            </div>
            <span className={step === s ? 'text-teal-700 font-medium' : 'text-gray-400'}>
              {s === 1 ? 'Flight' : s === 2 ? 'Details' : 'Sleep'}
            </span>
            {s < 3 && <span className="text-gray-300 mx-1">→</span>}
          </div>
        ))}
      </div>

      {/* Step 1: Flight Lookup */}
      {step === 1 && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Step 1: Flight Lookup</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Flight Number</label>
              <input
                type="text"
                value={form.flightNumber}
                onChange={(e) => setField('flightNumber', e.target.value.toUpperCase())}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                placeholder="e.g. AA100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Flight Date</label>
              <input
                type="date"
                value={form.flightDate}
                onChange={(e) => setField('flightDate', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          </div>
          {lookupError && (
            <p className="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              {lookupError}
            </p>
          )}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleFlightLookup}
              disabled={lookupLoading}
              className="bg-teal-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors disabled:opacity-50"
            >
              {lookupLoading ? 'Looking up...' : 'Look Up Flight'}
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Enter Manually
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Flight Details */}
      {step === 2 && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Step 2: Flight Details</h2>
          <div className="grid grid-cols-1 gap-4">
            <AirportSearch
              label="Origin Airport"
              value={form.originIata}
              onChange={(iata) => setField('originIata', iata)}
            />
            <AirportSearch
              label="Destination Airport"
              value={form.destIata}
              onChange={(iata) => setField('destIata', iata)}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Departure Date & Time (local)
              </label>
              <input
                type="datetime-local"
                value={form.departureLocal}
                onChange={(e) => setField('departureLocal', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Arrival Date & Time (local)
              </label>
              <input
                type="datetime-local"
                value={form.arrivalLocal}
                onChange={(e) => setField('arrivalLocal', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          </div>
          {step2Error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">
              {step2Error}
            </div>
          )}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => {
                if (!form.originIata || !form.destIata || !form.departureLocal || !form.arrivalLocal) {
                  setStep2Error('Please fill in all flight details including airports and times.');
                  return;
                }
                setStep2Error('');
                setStep(3);
              }}
              className="bg-teal-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Sleep Preferences */}
      {step === 3 && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Step 3: Sleep Preferences</h2>
          <p className="text-sm text-gray-500">
            Tell us about your normal sleep schedule so we can personalize your plan.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Usual Bedtime</label>
              <input
                type="time"
                value={form.habitualBedLocal}
                onChange={(e) => setField('habitualBedLocal', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Usual Wake Time</label>
              <input
                type="time"
                value={form.habitualWakeLocal}
                onChange={(e) => setField('habitualWakeLocal', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Chronotype Adjustment: {form.chronotypeOffsetMinutes > 0 ? '+' : ''}{form.chronotypeOffsetMinutes} min
            </label>
            <input
              type="range"
              min={-60}
              max={60}
              step={5}
              value={form.chronotypeOffsetMinutes}
              onChange={(e) => setField('chronotypeOffsetMinutes', parseInt(e.target.value))}
              className="w-full accent-teal-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Night owl (-60 min)</span>
              <span>Average</span>
              <span>Early bird (+60 min)</span>
            </div>
          </div>

          {submitError && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">
              {submitError}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={submitLoading}
              className="bg-teal-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors disabled:opacity-50"
            >
              {submitLoading ? 'Creating plan...' : 'Generate My Plan'}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
