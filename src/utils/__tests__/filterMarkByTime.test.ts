import { filterMarkByTime } from '../filterMarkByTime.ts';
import type { MarkEntryWithTimestamp } from '../../store/slices/markListSlice.ts';

const createMark = (date: string): MarkEntryWithTimestamp => ({
  moodMark: 'happy',
  sleepMark: 'norm',
  timestamp: new Date(date).getTime(),
});

describe('filterMarkByTime', () => {
  describe('Длина периода', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      // Дата выбрана так, чтобы календарные месяц и год не совпадали с опциями фильтра 30 и 365 дней. В марте 31 день, а 2024 году 366 дней.
      jest.setSystemTime(new Date('2024-04-03T06:24:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('возвращает последние 30 дней', () => {
      const today = createMark('2024-04-03T03:24:00');
      const firstDay = createMark('2024-03-05T03:24:00');
      const dayBefore = createMark('2024-03-04T03:24:00');
      const markList = [today, firstDay, dayBefore];

      expect(filterMarkByTime('month', markList)).toEqual([today, firstDay]);
    });

    test('возвращает последние 365 дней', () => {
      const today = createMark('2024-04-03T03:24:00');
      const firstDay = createMark('2023-04-05T03:24:00');
      const dayBefore = createMark('2023-04-04T03:24:00');
      const markList = [today, firstDay, dayBefore];

      expect(filterMarkByTime('year', markList)).toEqual([today, firstDay]);
    });
  });

  describe('Границы периода', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2026-12-26T06:24:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('включает первый день с 00:00:00.000', () => {
      const firstDay = createMark('2026-11-27T00:00:00.000');
      const dayBefore = createMark('2026-11-26T23:59:59.999');
      const markList = [firstDay, dayBefore];

      expect(filterMarkByTime('month', markList)).toEqual([firstDay]);
    });

    test('включает сегодня до 23:59:59.999', () => {
      const dayAfter = createMark('2026-12-27T00:00:00.000');
      const today = createMark('2026-12-26T23:59:59.999');
      const markList = [dayAfter, today];

      expect(filterMarkByTime('month', markList)).toEqual([today]);
    });
  });

  describe('Опции фильтра', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2026-12-26T06:24:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('10 дней назад  - есть в all, year и month', () => {
      const today = createMark('2026-12-26T03:24:00');
      const firstDay = createMark('2026-12-16T03:24:00');
      const markList = [today, firstDay];

      expect(filterMarkByTime('all', markList)).toEqual([today, firstDay]);
      expect(filterMarkByTime('month', markList)).toEqual([today, firstDay]);
      expect(filterMarkByTime('year', markList)).toEqual([today, firstDay]);
    });

    test('100 дней назад - есть в all и year, нет в month', () => {
      const today = createMark('2026-12-26T03:24:00');
      const firstDay = createMark('2026-09-17T03:24:00');
      const markList = [today, firstDay];

      expect(filterMarkByTime('all', markList)).toEqual([today, firstDay]);
      expect(filterMarkByTime('month', markList)).toEqual([today]);
      expect(filterMarkByTime('year', markList)).toEqual([today, firstDay]);
    });

    test('400 дней назад - есть только в all', () => {
      const today = createMark('2026-12-26T03:24:00');
      const firstDay = createMark('2025-11-21T03:24:00');
      const markList = [today, firstDay];

      expect(filterMarkByTime('all', markList)).toEqual([today, firstDay]);
      expect(filterMarkByTime('month', markList)).toEqual([today]);
      expect(filterMarkByTime('year', markList)).toEqual([today]);
    });
  });
  describe('Пустая история', () => {
    test('Пустая история', () => {
      expect(filterMarkByTime('all', [])).toEqual([]);
      expect(filterMarkByTime('month', [])).toEqual([]);
      expect(filterMarkByTime('year', [])).toEqual([]);
    });
  });
});
