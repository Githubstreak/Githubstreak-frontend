/**
 * Streak status helpers. Dates are compared in UTC to match the backend,
 * which resets streaks at midnight UTC.
 */

const utcDay = (date) =>
  Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());

/**
 * @param {string|Date|null} lastContributionDate
 * @param {Date} [now]
 * @returns {"today"|"pending"|"broken"|null}
 */
export const getStreakStatus = (lastContributionDate, now = new Date()) => {
  if (!lastContributionDate) return null;

  const lastContrib = new Date(lastContributionDate);
  if (Number.isNaN(lastContrib.getTime())) return null;

  const todayUTC = utcDay(now);
  const yesterdayUTC = todayUTC - 24 * 60 * 60 * 1000;
  const lastContribDateUTC = utcDay(lastContrib);

  if (lastContribDateUTC === todayUTC) return "today";
  if (lastContribDateUTC === yesterdayUTC) return "pending";
  return "broken";
};

/**
 * Time remaining until the next UTC midnight streak reset.
 *
 * @param {Date} [now]
 * @returns {{ hours: number, minutes: number, msUntilReset: number }}
 */
export const getTimeUntilReset = (now = new Date()) => {
  const midnightUTC = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    0,
    0
  );
  const msUntilReset = midnightUTC - now.getTime();
  const hours = Math.floor(msUntilReset / (1000 * 60 * 60));
  const minutes = Math.floor((msUntilReset % (1000 * 60 * 60)) / (1000 * 60));

  return { hours, minutes, msUntilReset };
};
