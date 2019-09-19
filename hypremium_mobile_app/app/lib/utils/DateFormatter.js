import moment from 'moment';

export default class DateFormatter {
  constructor(data) {
    this.data = data.sort((left, right) => {
      return moment.utc(left.created_at).diff(moment.utc(right.created_at));
    });
  }

  getDateRange() {
    const earliestDate = moment(this.data[0]);
    const latestDate = moment(this.data[this.data.length - 1]);

    if (!earliestDate.isSame(latestDate, 'year')) {
      return `${earliestDate.format('ll')}-${latestDate.format('ll')}`;
    }
    if (!earliestDate.isSame(latestDate, 'month')) {
      return `${earliestDate.format('MMM Do')} - ${latestDate.format('ll')}`;
    }
    return `${earliestDate.format('MMMM YYYY')}`;
  }

  timeAgo() {
    const latestDate = moment(this.data[this.data.length - 1]);
    return latestDate.fromNow().toUpperCase();
  }
}

export const lastSevenDays = () => {
  const currentMoment = moment();
  const momentAWeekAgo = moment().subtract(7, 'days');

  if (currentMoment.isSame(momentAWeekAgo, 'month')) {
    return `${momentAWeekAgo.format('MMM DD')} - ${currentMoment.format(
      'MMM DD',
    )}`;
  }
  return `${momentAWeekAgo.format('L')} - ${currentMoment.format('L')}`;
};

export const timeSince = timestamp => {
  const then = moment(timestamp);
  const now = moment();
  const diffInSeconds = now.diff(then, 'seconds');
  const diffInMinutes = now.diff(then, 'minutes');
  const diffInHours = now.diff(then, 'hours');
  const diffInDays = now.diff(then, 'days');
  const diffInMonths = now.diff(then, 'months');

  if (diffInMonths > 0) {
    return `${diffInMonths} month${diffInMonths === 1 ? '' : 's'} ago`;
  } else if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays === 1 ? '' : 's'} ago`;
  } else if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours === 1 ? '' : 's'} ago`;
  } else if (diffInMinutes > 0) {
    return `${diffInMinutes} minute${diffInMinutes === 1 ? '' : 's'} ago`;
  }

  return `${diffInSeconds} second${diffInSeconds === 1 ? '' : 's'} ago`;
};

export const monthDateAndYearFormatter = timestamp => {
  const date = moment(timestamp);
  return `${date.format('MMMM d, YYYY')}`;
};

// Expects format of MM/YY or less.
export const getMonthAndYearFrom = date => {
  if (date.includes('/')) {
    return date.split('/');
  }
  return [date, ''];
};
