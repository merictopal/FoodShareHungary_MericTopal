// Age check for a date of birth typed as DD/MM/YYYY (the format of the registration form).

const DOB_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;

// Local midnight of the date, or null when the text is not a real calendar date
const parseDob = (dob: string): Date | null => {
  const match = DOB_PATTERN.exec(dob);
  if (!match) return null;

  const [day, month, year] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);

  // Date rolls impossible dates over (31 February -> 3 March), so compare the parts again
  const isRealDate =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;

  return isRealDate ? date : null;
};

/**
 * True from the minAge-th birthday on (the birthday itself counts), using the device's local date.
 * Someone born on 29 February has their birthday on 1 March in non-leap years.
 * Invalid and future dates are never old enough.
 */
export const isAtLeastAge = (dob: string, minAge: number, today: Date = new Date()): boolean => {
  const birth = parseDob(dob);
  // Compare whole days; the time of day must not matter
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!birth || birth > todayDate) return false;

  // 29 February rolls over to 1 March when the target year is not a leap year
  const birthday = new Date(birth.getFullYear() + minAge, birth.getMonth(), birth.getDate());

  return todayDate >= birthday;
};
