/**
 * Where bookings happen. The Schedule page renders whichever provider is set
 * here: Skylar's Momence class schedule (components/MomenceSchedule.tsx), live
 * booking in the site's design on her Acuity data (components/LiveBooking.tsx),
 * the clickable prototype (components/Booking.tsx), a platform's own embed, or
 * a link to its hosted booking page.
 */
export type BookingProvider =
  | { kind: 'momence'; hostId: string }
  | { kind: 'live' }
  | { kind: 'prototype' }
  | { kind: 'embed'; name: string; src: string }
  | { kind: 'link'; name: string; href: string };

/**
 * Skylar's Momence account ("Places, Pilates"). The Host ID is the number after
 * "dashboard/" in her Momence dashboard URL. Her earlier Acuity booking, in the
 * site's design, is still available as { kind: 'live' }.
 */
export const bookingProvider: BookingProvider = { kind: 'momence', hostId: '355015' };
