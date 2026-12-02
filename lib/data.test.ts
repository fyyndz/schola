import { describe, expect, it } from 'vitest';
import { createInitialReminders } from './data';

describe('initial reminder dates', () => {
  it('creates upcoming reminders relative to the current date', () => {
    const reminders = createInitialReminders(new Date(2026, 11, 2, 12, 0));

    expect(reminders[0].scheduledAt).toBe('2026-12-03T07:00');
    expect(reminders[1].scheduledAt).toBe('2026-12-03T07:30');
    expect(reminders[2].scheduledAt).toBe('2026-12-02T19:30');
    expect(reminders[0].time).toContain('3 Des 2026');
  });

  it('starts the recurring evening reminder tomorrow after the current time', () => {
    const reminders = createInitialReminders(new Date(2026, 11, 2, 20, 0));

    expect(reminders[2].scheduledAt).toBe('2026-12-03T19:30');
  });
});
