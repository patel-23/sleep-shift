import { getSunTimes } from './sun';

export interface TimeBlock {
  start: string;
  end: string;
  label: string;
  isOutdoor: boolean;
  isSunglasses?: boolean;
}

export interface PlanDay {
  date: string;
  timezone: string;
  lat: number;
  lon: number;
  seekLightBlocks: TimeBlock[];
  avoidLightBlocks: TimeBlock[];
  sleepWindow: TimeBlock;
  notes: string[];
}

export interface TripPlanInput {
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

function getUtcOffsetHours(tz: string, date: Date): number {
  const fmt = (timeZone: string) =>
    new Intl.DateTimeFormat('en-US', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
  const parseMin = (s: string) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  let diff = (parseMin(fmt(tz)) - parseMin(fmt('UTC'))) / 60;
  if (diff > 12) diff -= 24;
  if (diff < -12) diff += 24;
  return diff;
}

function hoursToHHMM(h: number): string {
  const w = ((h % 24) + 24) % 24;
  const hh = Math.floor(w);
  const mm = Math.min(59, Math.round((w - hh) * 60));
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/** Maximum phase shift per hour of light exposure in the PRC model (hours/hour) */
const PRC_AMPLITUDE = 0.5;

function prcShift(ct: number, duration: number): number {
  const ctN = ((ct % 24) + 24) % 24;
  if (ctN >= 22 || ctN < 6) {
    const ctAdj = ctN >= 22 ? ctN : ctN + 24;
    return A * Math.sin((Math.PI * (ctAdj - 22)) / 8) * duration;
  }
  if (ctN >= 14 && ctN < 22) {
    return -A * Math.sin((Math.PI * (ctN - 14)) / 8) * duration;
  }
  return 0;
}

function findBestLightWindow(
  cbTminLocal: number,
  direction: 'advance' | 'delay',
  avoidCenter?: number
): { center: number; shift: number } {
  const blockDuration = 1.5;
  let bestScore = -Infinity;
  let bestCenter = cbTminLocal + 2 + blockDuration / 2;

  for (let i = 0; i <= 31; i++) {
    const rawHour = cbTminLocal + 2 + i * 0.5;
    const center = ((rawHour % 24) + 24) % 24;

    if (avoidCenter !== undefined) {
      let diff = Math.abs(center - avoidCenter);
      if (diff > 12) diff = 24 - diff;
      if (diff < blockDuration) continue;
    }

    const ct = center - cbTminLocal;
    const rawShift = prcShift(ct, blockDuration);
    const score = direction === 'advance' ? rawShift : -rawShift;

    if (score > bestScore) {
      bestScore = score;
      bestCenter = center;
    }
  }

  const ct = bestCenter - cbTminLocal;
  const rawShift = prcShift(ct, blockDuration);
  const finalShift = direction === 'advance' ? rawShift : -rawShift;
  return { center: bestCenter, shift: finalShift };
}

function isDaylight(hour: number, sunriseLocal: number, sunsetLocal: number): boolean {
  const h = ((hour % 24) + 24) % 24;
  return h >= sunriseLocal && h <= sunsetLocal;
}

function getSunTimesLocalHours(dateStr: string, lat: number, lon: number, tz: string): { sunriseLocal: number; sunsetLocal: number } {
  const refDate = new Date(`${dateStr}T12:00:00Z`);
  const { sunrise, sunset } = getSunTimes(refDate, lat, lon);
  const offset = getUtcOffsetHours(tz, refDate);
  const sr = ((sunrise.getUTCHours() + sunrise.getUTCMinutes() / 60 + offset) % 24 + 24) % 24;
  const ss = ((sunset.getUTCHours() + sunset.getUTCMinutes() / 60 + offset) % 24 + 24) % 24;
  return { sunriseLocal: sr, sunsetLocal: ss };
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function generatePlan(input: TripPlanInput): PlanDay[] {
  const { originTz, destTz, originLat, originLon, destLat, destLon,
    departureUtc, arrivalUtc, habitualWakeLocal, chronotypeOffsetMinutes } = input;

  const [wakeH, wakeM] = habitualWakeLocal.split(':').map(Number);
  const wakeTimeHours = wakeH + wakeM / 60;
  const cbTminOriginLocal = ((wakeTimeHours - 2.0 + chronotypeOffsetMinutes / 60) % 24 + 24) % 24;

  const depDate = departureUtc.slice(0, 10);
  const arrDate = arrivalUtc.slice(0, 10);
  const planStartDate = addDays(depDate, -3);
  const planEndDate = addDays(arrDate, 5);

  const originOffset = getUtcOffsetHours(originTz, new Date(departureUtc));
  const destOffset = getUtcOffsetHours(destTz, new Date(arrivalUtc));
  const totalShiftNeeded = destOffset - originOffset;
  const direction: 'advance' | 'delay' = totalShiftNeeded >= 0 ? 'advance' : 'delay';

  let accumulatedShift = 0;
  const planDays: PlanDay[] = [];
  let currentDate = planStartDate;

  while (currentDate <= planEndDate) {
    const isAfterArrival = currentDate > arrDate;
    const isBeforeDeparture = currentDate < depDate;
    const isTransit = !isBeforeDeparture && !isAfterArrival;

    const lat = isAfterArrival ? destLat : originLat;
    const lon = isAfterArrival ? destLon : originLon;
    const tz = isAfterArrival ? destTz : originTz;

    const dayRef = new Date(`${currentDate}T12:00:00Z`);
    const currentOffset = getUtcOffsetHours(tz, dayRef);
    const cbTminLocal = ((cbTminOriginLocal + accumulatedShift + (currentOffset - originOffset)) % 24 + 24) % 24;
    const { sunriseLocal, sunsetLocal } = getSunTimesLocalHours(currentDate, lat, lon, tz);

    const notes: string[] = [];
    const daysFromDep = Math.round(
      (new Date(`${currentDate}T12:00:00Z`).getTime() - new Date(`${depDate}T12:00:00Z`).getTime()) / 86400000
    );

    if (isTransit) {
      notes.push('Travel day — follow origin light schedule');
    } else if (isBeforeDeparture) {
      notes.push(`Pre-departure: Begin shifting (${Math.abs(daysFromDep)} day${Math.abs(daysFromDep) !== 1 ? 's' : ''} before flight)`);
    } else {
      notes.push(`Post-arrival day ${daysFromDep}: Continue light therapy`);
    }

    if (Math.abs(totalShiftNeeded) > 0.5) {
      notes.push(`Goal: shift circadian phase ${direction === 'advance' ? 'earlier' : 'later'} by ${Math.abs(totalShiftNeeded).toFixed(1)}h`);
    }

    const seekResult = findBestLightWindow(cbTminLocal, direction);
    const seekCenter = seekResult.center;
    const seekBlock: TimeBlock = {
      start: hoursToHHMM(seekCenter - 0.75),
      end: hoursToHHMM(seekCenter + 0.75),
      label: isDaylight(seekCenter, sunriseLocal, sunsetLocal) ? 'Seek bright light (go outside)' : 'Seek bright light (use light box)',
      isOutdoor: isDaylight(seekCenter, sunriseLocal, sunsetLocal),
    };

    const avoidDirection: 'advance' | 'delay' = direction === 'advance' ? 'delay' : 'advance';
    const avoidResult = findBestLightWindow(cbTminLocal, avoidDirection, seekCenter);
    const avoidCenter = avoidResult.center;
    const avoidDaylight = isDaylight(avoidCenter, sunriseLocal, sunsetLocal);
    const avoidBlock: TimeBlock = {
      start: hoursToHHMM(avoidCenter - 0.75),
      end: hoursToHHMM(avoidCenter + 0.75),
      label: avoidDaylight ? 'Avoid bright light (wear sunglasses)' : 'Avoid bright light (stay in dim light)',
      isOutdoor: false,
      isSunglasses: avoidDaylight,
    };

    const sleepBlock: TimeBlock = {
      start: hoursToHHMM(cbTminLocal - 5),
      end: hoursToHHMM(cbTminLocal + 3),
      label: 'Sleep window',
      isOutdoor: false,
    };

    if (!isTransit && Math.abs(totalShiftNeeded) > 0.5) {
      const remaining = totalShiftNeeded - accumulatedShift;
      if (Math.abs(remaining) > 0.1) {
        const todayShift = Math.sign(seekResult.shift) * Math.min(Math.abs(seekResult.shift), 1.5);
        if ((direction === 'advance' && todayShift > 0) || (direction === 'delay' && todayShift < 0)) {
          accumulatedShift += Math.abs(todayShift) > Math.abs(remaining) ? remaining : todayShift;
        }
      }
    }

    planDays.push({ date: currentDate, timezone: tz, lat, lon, seekLightBlocks: [seekBlock], avoidLightBlocks: [avoidBlock], sleepWindow: sleepBlock, notes });
    currentDate = addDays(currentDate, 1);
  }

  return planDays;
}
