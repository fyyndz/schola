import type { DayName } from './types';

export const HOUR_MS = 3600 * 1000;
export const DAY_MS = 24 * HOUR_MS;

export function getTodayDateInfo(date: Date = new Date()) {
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('id-ID', options).format(date);
  const pad = (value: number) => String(value).padStart(2, '0');

  return {
    date: date.getDate(),
    isoDate: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    dayName: format({ weekday: 'long' }),
    label: format({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    short: format({ day: 'numeric', month: 'short', year: 'numeric' }),
  };
}

const today = getTodayDateInfo();
export const TODAY_DATE = today.date;
export const TODAY_ISO_DATE = today.isoDate;
export const TODAY_DAY_NAME = today.dayName;
export const TODAY_LABEL = today.label;
export const TODAY_SHORT = today.short;

export const DAYS: DayName[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
export const SEMESTERS = ['Ganjil 2026/2027', 'Genap 2026/2027'] as const;
export const CALENDAR_DAY_HEADERS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
export const NEW_CARD_ICONS = ['book-open', 'sparkles', 'compass', 'brain', 'pencil-ruler', 'lightbulb'];
