import { PlanDay, TimeBlock } from './prc';

function foldLine(line: string): string {
  if (line.length <= 75) return line;
  let result = '';
  let remaining = line;
  let first = true;
  while (remaining.length > 0) {
    const maxLen = first ? 75 : 74;
    if (remaining.length <= maxLen) {
      result += (first ? '' : '\r\n ') + remaining;
      break;
    }
    result += (first ? '' : '\r\n ') + remaining.slice(0, maxLen);
    remaining = remaining.slice(maxLen);
    first = false;
  }
  return result;
}

function formatDT(dateStr: string, timeStr: string): string {
  // dateStr: YYYY-MM-DD, timeStr: HH:MM
  const [y, mo, d] = dateStr.split('-');
  const [h, m] = timeStr.split(':');
  return `${y}${mo}${d}T${h}${m}00`;
}

function addMinutesToTime(dateStr: string, timeStr: string, minutes: number): { date: string; time: string } {
  const [h, m] = timeStr.split(':').map(Number);
  const totalMinutes = h * 60 + m + minutes;
  const newH = Math.floor(((totalMinutes / 60) % 24 + 24) % 24);
  const newM = ((totalMinutes % 60) + 60) % 60;
  // Handle day overflow
  let date = dateStr;
  if (totalMinutes >= 24 * 60) {
    const d = new Date(`${dateStr}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + Math.floor(totalMinutes / (24 * 60)));
    date = d.toISOString().slice(0, 10);
  } else if (totalMinutes < 0) {
    const d = new Date(`${dateStr}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    date = d.toISOString().slice(0, 10);
  }
  return {
    date,
    time: `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`,
  };
}

function makeEvent(
  uid: string,
  summary: string,
  tz: string,
  startDate: string,
  startTime: string,
  endDate: string,
  endTime: string,
  description: string,
  categories: string
): string {
  const dtStart = formatDT(startDate, startTime);
  const dtEnd = formatDT(endDate, endTime);
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z/, 'Z');

  const lines = [
    'BEGIN:VEVENT',
    foldLine(`UID:${uid}`),
    foldLine(`DTSTAMP:${now}`),
    foldLine(`DTSTART;TZID=${tz}:${dtStart}`),
    foldLine(`DTEND;TZID=${tz}:${dtEnd}`),
    foldLine(`SUMMARY:${summary}`),
    foldLine(`DESCRIPTION:${description}`),
    foldLine(`CATEGORIES:${categories}`),
    'END:VEVENT',
  ];
  return lines.join('\r\n');
}

function blockToEvents(
  block: TimeBlock,
  date: string,
  tz: string,
  uid: string,
  categories: string
): string {
  const endResult = addMinutesToTime(date, block.start, 90);
  return makeEvent(
    uid,
    block.label,
    tz,
    date,
    block.start,
    endResult.date,
    endResult.time,
    block.label,
    categories
  );
}

export function generateICS(
  trip: { id: string; flightNumber: string },
  plan: PlanDay[]
): string {
  const events: string[] = [];

  for (const day of plan) {
    const { date, timezone } = day;

    day.seekLightBlocks.forEach((block, i) => {
      const uid = `${trip.id}-${date}-seek-${i}@sleepshift`;
      events.push(blockToEvents(block, date, timezone, uid, 'SEEK-LIGHT'));
    });

    day.avoidLightBlocks.forEach((block, i) => {
      const uid = `${trip.id}-${date}-avoid-${i}@sleepshift`;
      events.push(blockToEvents(block, date, timezone, uid, 'AVOID-LIGHT'));
    });

    const sleepUid = `${trip.id}-${date}-sleep-0@sleepshift`;
    const sleepEnd = addMinutesToTime(date, day.sleepWindow.start, 480); // 8 hours
    const sleepEvent = makeEvent(
      sleepUid,
      day.sleepWindow.label,
      timezone,
      date,
      day.sleepWindow.start,
      sleepEnd.date,
      sleepEnd.time,
      'Sleep window — target bedtime',
      'SLEEP'
    );
    events.push(sleepEvent);
  }

  const flightName = trip.flightNumber ? ` - ${trip.flightNumber}` : '';
  const calName = `SleepShift Plan${flightName}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SleepShift//SleepShift 1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    foldLine(`X-WR-CALNAME:${calName}`),
    'X-WR-TIMEZONE:UTC',
    ...events,
    'END:VCALENDAR',
  ];

  return lines.join('\r\n') + '\r\n';
}
