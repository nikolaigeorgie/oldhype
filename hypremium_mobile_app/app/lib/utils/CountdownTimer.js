// takes a string of duration, normalizes with 0 if required
const padWithZero = duration =>
  duration.length === 1 ? `0${duration}` : duration;

/*
 * Takes two dates (formatted, e.g. with moment), returns difference
 * in days, hours, minutes, and seconds
 */

export const countdownFromTo = (startTime, endTime) => {
  const timeDiff = endTime.diff(startTime, 'seconds');
  const dayInSec = 60 * 60 * 24;
  const hourInSec = 60 * 60;
  const minuteInSec = 60;

  const days = Math.floor(timeDiff / dayInSec);
  const hours = Math.floor((timeDiff % dayInSec) / hourInSec);
  const minutes = Math.floor((timeDiff % hourInSec) / minuteInSec);
  const seconds = Math.floor(timeDiff % minuteInSec);

  const normalizedDays = padWithZero(`${days}`);
  const normalizedHours = padWithZero(`${hours}`);
  const normalizedMinutes = padWithZero(`${minutes}`);
  const normalizedSeconds = padWithZero(`${seconds}`);

  return `${normalizedDays} : ${normalizedHours} : ${normalizedMinutes} : ${normalizedSeconds}`;
};
