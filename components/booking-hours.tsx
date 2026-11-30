import { business } from '../content/business';
import { format12Hour, type Day } from '../lib/hours';
import { site } from '../lib/site';
import { timeZoneLabel } from '../lib/time-zone';

const hours = business.bookingHours;
const zone = timeZoneLabel(site.timeZone);

export const bookingHoursTable = hours.length ? (
  <div className="border-t border-line pt-4">
    <h2 className="font-tech text-xs font-bold uppercase tracking-widest text-muted">
      Booking-line hours{zone ? ` (${zone})` : ''}
    </h2>
    <p className="mt-1 text-xs text-muted">
      {business.phone ? 'Phone and email reply hours' : 'Email reply hours'} — events run into the night as scheduled.
    </p>
    <dl className="mt-3 space-y-1 font-tech text-xs">
      {hours.map(({ day, opens, closes }) => (
        <div key={day} className="flex justify-between gap-4">
          <dt className="text-muted">{day}</dt>
          <dd className="text-ink">
            {opens && closes ? `${format12Hour(opens)} – ${format12Hour(closes)}` : 'Closed'}
          </dd>
        </div>
      ))}
    </dl>
  </div>
) : null;

export function BookingHoursSummary({ className }: { className: string }) {
  if (!hours.length) return null;
  const groups: { first: Day; last: Day; label: string }[] = [];
  for (const { day, opens, closes } of hours) {
    const label = opens && closes ? `${opens}–${closes}` : 'closed';
    const previous = groups.at(-1);
    if (previous?.label === label) {
      previous.last = day;
    } else {
      groups.push({ first: day, last: day, label });
    }
  }
  const summary = groups.map(({ first, last, label }) => {
    const start = first.slice(0, 3);
    return `${first === last ? start : `${start}–${last.slice(0, 3)}`} ${label}`;
  }).join(' · ');
  return <p className={className}>{summary}{zone ? ` (${zone})` : ''}</p>;
}
