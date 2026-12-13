import type { APIRoute } from 'astro';
import { event, fullAddress } from '../data/event';

/** Erzeugt beim Build eine Kalenderdatei (.ics) für Apple, Google & Outlook. */
const toICSDate = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');

export const GET: APIRoute = ({ site }) => {
  const url = site ? new URL(import.meta.env.BASE_URL, site).href : '';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Weihnachtsabend//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:weihnachtsabend-${toICSDate(event.start)}@weihnachtsabend`,
    `DTSTAMP:${toICSDate(new Date().toISOString())}`,
    `DTSTART:${toICSDate(event.start)}`,
    `DTEND:${toICSDate(event.end)}`,
    `SUMMARY:${escape(`${event.title} bei ${event.host}`)}`,
    `LOCATION:${escape(fullAddress)}`,
    `DESCRIPTION:${escape(`Weihnachtsmenü & Wichteln. Alle Infos: ${url}`)}`,
    `GEO:${event.address.lat};${event.address.lon}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escape('Morgen: Weihnachtsabend – Wichtelgeschenk nicht vergessen!')}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
