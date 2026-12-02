import { describe, expect, it } from 'vitest';
import { getTodayDateInfo } from './constants';

describe('today date information', () => {
  it('formats the provided local date for dashboard and calendar use', () => {
    expect(getTodayDateInfo(new Date(2026, 11, 2, 12, 0))).toEqual({
      date: 2,
      isoDate: '2026-12-02',
      dayName: 'Rabu',
      label: 'Rabu, 2 Desember 2026',
      short: '2 Des 2026',
    });
  });
});
