// Single source of truth for business info that appears across multiple pages.
// Update here — the Footer, Contact, and FAQ pages all read from this.

export const contact = {
  // Generic fallback used in booking/upload flows — points to Utica Ave.
  phone: '(718) 773-0034',
  phoneHref: 'tel:+17187730034',
  email: 'info@divinetaxservices.com',
  emailHref: 'mailto:info@divinetaxservices.com',
}

export const locations = [
  {
    label: 'Rutland Rd — Brooklyn',
    address: '1007 Rutland Rd, Brooklyn, NY 11212',
    mapsHref: 'https://maps.google.com/?q=1007+Rutland+Rd+Brooklyn+NY+11212',
    phone: ' (347) 422-1083',
    phoneHref: 'tel:+13474221083',
  },
  {
    label: 'Utica Ave — Brooklyn',
    address: '744B Utica Ave, Brooklyn, NY 11203',
    mapsHref: 'https://maps.google.com/?q=744B+Utica+Ave+Brooklyn+NY+11203',
    phone: ' (718) 773-0034',
    phoneHref: 'tel:+17187730034',
  },
]

export const businessHours = [
  { days: 'Mon – Fri', time: '10am – 7pm' },
  { days: 'Saturday', time: '10am – 5pm' },
  { days: 'Sunday', time: 'Closed' },
]

// Bookable consultation hours by weekday (0 = Sun … 6 = Sat), as
// [openHour, closeHour] in 24-hour local time, or null when closed.
// Keep this in sync with `businessHours` above — the booking widget
// (src/pages/Book.jsx) reads from here to generate open time slots.
export const bookingHours = {
  0: null,        // Sunday — closed
  1: [10, 19],    // Mon – Fri, 10am – 7pm
  2: [10, 19],
  3: [10, 19],
  4: [10, 19],
  5: [10, 19],
  6: [10, 17],    // Saturday, 10am – 5pm
}

// Length of a single consultation slot, in minutes.
export const slotMinutes = 30

// How far ahead clients may book, in days.
export const bookingWindowDays = 60
