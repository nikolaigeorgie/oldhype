import moment from 'moment';

const NOTIFICATION_DAY_CUTOFF = 2;

export const isRecent = notification => {
  const threeDaysAgo = moment()
    .subtract(NOTIFICATION_DAY_CUTOFF, 'days')
    .format();
  const notificationDate = moment(notification.created_at).format();

  return moment(notificationDate).isAfter(threeDaysAgo);
};

export const partitionNotifications = (notifications, unviewed) =>
  notifications
    .slice(unviewed)
    .reduce(
      ([recent, earlier], notification) =>
        isRecent(notification)
          ? [[...recent, notification], earlier]
          : [recent, [...earlier, notification]],
      [unviewed ? [...notifications.slice(0, unviewed)] : [], []],
    );
