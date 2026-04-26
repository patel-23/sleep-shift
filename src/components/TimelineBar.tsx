'use client';

import { PlanDay } from '@/lib/prc';
import { getSunTimes } from '@/lib/sun';

interface Props {
  day: PlanDay;
}

function timeToPercent(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return ((h * 60 + m) / (24 * 60)) * 100;
}

function hoursToPercent(hours: number): number {
  return (hours / 24) * 100;
}

export default function TimelineBar({ day }: Props) {
  const refDate = new Date(`${day.date}T12:00:00Z`);
  const { sunrise, sunset } = getSunTimes(refDate, day.lat, day.lon);

  // Convert sunrise/sunset UTC to local hours using a simple approach
  // We use the Intl API to format the UTC times in the target timezone
  const toLocalHours = (utcDate: Date): number => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: day.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(utcDate).split(':');
    return parseInt(parts[0]) + parseInt(parts[1]) / 60;
  };

  const sunriseHours = toLocalHours(sunrise);
  const sunsetHours = toLocalHours(sunset);

  const blocks = [
    ...day.seekLightBlocks.map((b) => ({ ...b, color: 'bg-amber-400' })),
    ...day.avoidLightBlocks.map((b) => ({ ...b, color: 'bg-blue-400' })),
    { ...day.sleepWindow, color: 'bg-indigo-500' },
  ];

  return (
    <div className="relative w-full h-8 bg-gray-100 rounded-full overflow-hidden">
      {/* Daylight band */}
      <div
        className="absolute h-full bg-yellow-100"
        style={{
          left: `${hoursToPercent(sunriseHours)}%`,
          width: `${hoursToPercent(sunsetHours - sunriseHours)}%`,
        }}
      />

      {/* Blocks */}
      {blocks.map((block, i) => {
        const startPct = timeToPercent(block.start);
        const endPct = timeToPercent(block.end);
        // Handle overnight wrap
        const width = endPct > startPct ? endPct - startPct : 100 - startPct + endPct;
        return (
          <div
            key={i}
            title={block.label}
            className={`absolute h-full ${block.color} opacity-80 rounded`}
            style={{
              left: `${startPct}%`,
              width: `${Math.max(width, 1)}%`,
            }}
          />
        );
      })}

      {/* Sunrise marker */}
      <div
        className="absolute h-full w-px bg-orange-400"
        style={{ left: `${hoursToPercent(sunriseHours)}%` }}
        title={`Sunrise ~${Math.floor(sunriseHours)}:${String(Math.round((sunriseHours % 1) * 60)).padStart(2, '0')}`}
      />
      {/* Sunset marker */}
      <div
        className="absolute h-full w-px bg-orange-600"
        style={{ left: `${hoursToPercent(sunsetHours)}%` }}
        title={`Sunset ~${Math.floor(sunsetHours)}:${String(Math.round((sunsetHours % 1) * 60)).padStart(2, '0')}`}
      />

      {/* Hour tick marks */}
      {[6, 12, 18].map((h) => (
        <div
          key={h}
          className="absolute h-full w-px bg-gray-300 opacity-50"
          style={{ left: `${hoursToPercent(h)}%` }}
        />
      ))}
    </div>
  );
}
