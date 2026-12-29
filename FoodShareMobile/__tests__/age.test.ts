/**
 * Registration age check: full date of birth (DD/MM/YYYY) against a fixed "today".
 */
import { isAtLeastAge } from '../src/utils/age';

// Local-time constructor (month is 0-based); the hour shows that the time of day is ignored
const day = (year: number, month: number, date: number, hour = 12) =>
  new Date(year, month - 1, date, hour);

const TODAY = day(2026, 12, 29);

describe('isAtLeastAge', () => {
  it.each([
    ['18 today', '29/12/2008', true],
    ['18 tomorrow', '30/12/2008', false],
    ['18 yesterday', '28/12/2008', true],
    ['born in 2009, birthday already passed this year (17)', '01/01/2009', false],
    ['born in 2009, birthday not passed yet this year (16)', '31/12/2009', false],
    ['born in 2008, birthday later this year (still 17)', '31/12/2008', false],
    ['clearly an adult', '15/08/2002', true],
  ])('%s', (_name, dob, expected) => {
    expect(isAtLeastAge(dob, 18, TODAY)).toBe(expected);
  });

  it('reads the first part as the day and the second as the month', () => {
    // 5 November 2008 is allowed from 5 November 2026, not from 11 May 2026
    expect(isAtLeastAge('05/11/2008', 18, day(2026, 5, 11))).toBe(false);
    expect(isAtLeastAge('05/11/2008', 18, day(2026, 11, 5))).toBe(true);
  });

  it('ignores the time of day on the birthday and the day before', () => {
    expect(isAtLeastAge('29/12/2008', 18, day(2026, 12, 29, 0))).toBe(true);
    expect(isAtLeastAge('29/12/2008', 18, day(2026, 12, 28, 23))).toBe(false);
  });

  it('treats 1 March as the birthday of 29 February in a non-leap year', () => {
    expect(isAtLeastAge('29/02/2008', 18, day(2026, 2, 28))).toBe(false);
    expect(isAtLeastAge('29/02/2008', 18, day(2026, 3, 1))).toBe(true);
  });

  it('uses 29 February itself when the target year is a leap year', () => {
    expect(isAtLeastAge('29/02/2008', 20, day(2028, 2, 28))).toBe(false);
    expect(isAtLeastAge('29/02/2008', 20, day(2028, 2, 29))).toBe(true);
  });

  it.each([
    '',
    'abc',
    '15/08',
    '15/08/02',
    '1/8/2002',
    '2002/08/15',
    '15-08-2002',
    '15/08/2002 ',
    '15/13/2002',
    '15/00/2002',
    '00/08/2002',
    '32/08/2002',
    '31/02/2002',
    '31/04/2002',
    '29/02/2007',
    '01/01/0000',
  ])('rejects the invalid date "%s"', (dob) => {
    expect(isAtLeastAge(dob, 18, TODAY)).toBe(false);
  });

  it('rejects future dates, even without a minimum age', () => {
    expect(isAtLeastAge('01/01/2030', 18, TODAY)).toBe(false);
    expect(isAtLeastAge('30/12/2026', 0, TODAY)).toBe(false);
    expect(isAtLeastAge('29/12/2026', 0, TODAY)).toBe(true);
  });

  describe('without an explicit today', () => {
    beforeEach(() => jest.useFakeTimers().setSystemTime(day(2027, 1, 1)));
    afterEach(() => jest.useRealTimers());

    it('uses the current date', () => {
      expect(isAtLeastAge('01/01/2009', 18)).toBe(true);
      expect(isAtLeastAge('02/01/2009', 18)).toBe(false);
    });
  });
});
