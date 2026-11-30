import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "Your floor. Full till the last track.";
export const introduction: string = "Three working Chicago DJs with full sound, lighting and effects rigs for weddings, corporate launches, milestone parties, school dances and afterhours club sets.";
export const publicEmail: string = "hello@midnightpulsedj.com";
export const publicPhone: string = "(312) 555-0143";
export const serviceArea: string = "Chicago and suburbs within 60 miles of the Loop (travel fee beyond 60 miles quoted in our reply).";
export const bookingSchedule: string = "Mo-Fr 11:00–19:00; Sa 12:00–16:00";

export interface Business {
  /** Public display name from site.config.json. */
  name: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public booking-line phone number; blank hides it. */
  phone: string;
  /** Geographic coverage description (no public showroom/address). */
  serviceArea: string;
  /** Booking-line hours (phone and email replies, not event end times). */
  bookingHours: readonly OpeningHours[];
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: site.name,
  email: publicEmail,
  phone: publicPhone,
  serviceArea,
  bookingHours: parseOpeningHours(bookingSchedule),
  enquiries: {
    title: 'Check your date',
    introduction:
      "Send your event details for a date check and written quote. We'll reply with availability and a written quote; your date is held only once you've confirmed in writing.",
    usefulToInclude: [
      'Event date and approximate start/finish times',
      'Event type (wedding, corporate, house party, school dance or club set)',
      'Venue name and neighbourhood or suburb',
      'Rough guest count',
      'Package or add-on gear you are interested in (or paste your rig estimate)',
      'Any must-play tracks or do-not-play rules',
    ],
  },
};
