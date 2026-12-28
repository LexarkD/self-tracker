import { checkingTimeout } from '../checkingTimeout.ts';

describe('checkingTimeout', () => {
  test('возвращает true, если новая запись сделана на следующий день', () => {
    const lastEntry = new Date(2026, 0, 10, 23, 59).getTime();
    const newEntry = new Date(2026, 0, 11, 0, 1).getTime();

    expect(checkingTimeout(lastEntry, newEntry)).toBe(true);
  });

  test('возвращает true, если новая запись сделана в тот же день следующего года', () => {
    const lastEntry = new Date(2026, 0, 10, 23, 59).getTime();
    const newEntry = new Date(2027, 0, 10, 23, 59).getTime();

    expect(checkingTimeout(lastEntry, newEntry)).toBe(true);
  });

  test('возвращает false, если обе записи сделаны в один день', () => {
    const lastEntry = new Date(2026, 0, 10, 9, 0).getTime();
    const newEntry = new Date(2026, 0, 10, 21, 0).getTime();

    expect(checkingTimeout(lastEntry, newEntry)).toBe(false);
  });

  test('возвращает false, если новая запись сделана в предыдущий день', () => {
    const lastEntry = new Date(2026, 0, 10, 0, 1).getTime();
    const newEntry = new Date(2026, 0, 9, 23, 59).getTime();

    expect(checkingTimeout(lastEntry, newEntry)).toBe(false);
  });
});
