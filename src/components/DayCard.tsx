'use client';

import { PlanDay } from '@/lib/prc';
import TimelineBar from './TimelineBar';

interface Props {
  day: PlanDay;
  dayLabel: string;
}

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  return d.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

export default function DayCard({ day, dayLabel }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-1">
        <div>
          <span className="text-sm font-semibold text-teal-600 uppercase tracking-wide">{dayLabel}</span>
          <h3 className="text-lg font-semibold text-gray-900">{formatDate(day.date)}</h3>
          <p className="text-xs text-gray-500">{day.timezone}</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>12am</span>
          <span>6am</span>
          <span>12pm</span>
          <span>6pm</span>
          <span>12am</span>
        </div>
        <TimelineBar day={day} />
      </div>

      {/* Blocks */}
      <div className="space-y-2 mt-4">
        {day.seekLightBlocks.map((block, i) => (
          <div key={i} className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <span className="text-xl flex-shrink-0">☀️</span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-amber-800 text-sm">{block.start} – {block.end}</span>
                {block.isOutdoor && (
                  <span className="text-xs bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full">Outdoors</span>
                )}
                {!block.isOutdoor && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Light box</span>
                )}
              </div>
              <p className="text-sm text-amber-700 mt-0.5">{block.label}</p>
            </div>
          </div>
        ))}

        {day.avoidLightBlocks.map((block, i) => (
          <div key={i} className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <span className="text-xl flex-shrink-0">🕶️</span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-blue-800 text-sm">{block.start} – {block.end}</span>
                {block.isSunglasses && (
                  <span className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">Wear sunglasses</span>
                )}
              </div>
              <p className="text-sm text-blue-700 mt-0.5">{block.label}</p>
            </div>
          </div>
        ))}

        <div className="flex items-start gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
          <span className="text-xl flex-shrink-0">😴</span>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-indigo-800 text-sm">
                {day.sleepWindow.start} – {day.sleepWindow.end}
              </span>
            </div>
            <p className="text-sm text-indigo-700 mt-0.5">{day.sleepWindow.label}</p>
          </div>
        </div>
      </div>

      {/* Notes */}
      {day.notes.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <ul className="space-y-1">
            {day.notes.map((note, i) => (
              <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="text-teal-500 mt-0.5 flex-shrink-0">•</span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
