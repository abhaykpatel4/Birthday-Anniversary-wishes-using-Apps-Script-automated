/** Logs the age for a birth date. Edit the date below, then run `logAge`. */
function logAge() {
  const birthDate = new Date(2022, 9, 20); // Months start at 0, so 9 = October.
  const age = calculateAge(birthDate, new Date());

  Logger.log(`${age.years} years, ${age.months} months, and ${age.days} days`);
  Logger.log(`${age.daysToNextBirthday} days left for your next birthday`);
}

/** Returns the age in years, months and days, plus days to the next birthday. */
function calculateAge(birthDate, today) {
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth();
  const day = birthDate.getDate();

  // Date `count` months after birth, limited to the last day of shorter months.
  // UTC avoids daylight-saving shifts when counting days.
  const monthsAfterBirth = (count) => {
    const lastDay = new Date(Date.UTC(year, month + count + 1, 0)).getUTCDate();
    return Date.UTC(year, month + count, Math.min(day, lastDay));
  };

  const DAY_MS = 24 * 60 * 60 * 1000;
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

  let months = (today.getFullYear() - year) * 12 + today.getMonth() - month;
  if (monthsAfterBirth(months) > now) months--;
  const years = Math.floor(months / 12);

  return {
    years: years,
    months: months % 12,
    days: (now - monthsAfterBirth(months)) / DAY_MS,
    daysToNextBirthday: (monthsAfterBirth((years + 1) * 12) - now) / DAY_MS,
  };
}
