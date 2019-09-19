import { UserService } from 'hypremium-sdk';
import { Navigation } from 'react-native-navigation';
import PushNotification from 'react-native-push-notification';
import moment from 'moment';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import formatBadgeCount from '../../lib/utils/FormatBadgeCount';
// constants
export const FETCH_USER_NOTIFICATIONS = 'FETCH_USER_NOTIFICATIONS';
export const RECEIVE_USER_NOTIFICATIONS = 'RECEIVE_USER_NOTIFICATIONS';
export const USER_NOTIFICATIONS_FETCH_FAIL = 'USER_NOTIFICATIONS_FETCH_FAIL';
export const FETCH_NEXT_NOTIFICATIONS_PAGE = 'FETCH_NEXT_NOTIFICATIONS_PAGE';
export const REFRESH_USER_NOTIFICATIONS = 'REFRESH_USER_NOTIFICATIONS';
export const USER_NOTIFICATIONS_REFRESH_FAIL =
  'USER_NOTIFICATIONS_REFRESH_FAIL';
export const RECIEVE_NEXT_NOTIFICATIONS_PAGE =
  'RECIEVE_NEXT_NOTIFICATIONS_PAGE';
export const APPEND_NEW_NOTIFICATIONS = 'APPEND_NEW_NOTIFICATIONS';
export const CLEAR_BADGE_NUMBER = 'CLEAR_BADGE_NUMBER';
export const RECEIVE_UPDATED_NOTIFICATIONS = 'RECIEVE_UPDATED_NOTIFICATIONS';
export const UPDATE_TOUCHED_ITEM = 'UPDATE_TOUCHED_ITEM';
export const TOGGLE_TOUCHED_BOOL = 'TOGGLE_TOUCHED_BOOL';
export const REMOVE_DELETED_NOTIFICATION = 'REMOVE_DELETED_NOTIFICATION';
// helper function
const transformData = results => {
  const today = [];
  const thisWeek = [];
  const thisMonth = [];
  const earlier = [];
  results.forEach(entry => {
    if (moment(entry.created_at).isSame(new Date(), 'day')) {
      today.push(entry);
    } else if (moment(entry.created_at).isSame(new Date(), 'week')) {
      thisWeek.push(entry);
    } else if (moment(entry.created_at).isSame(new Date(), 'Month')) {
      thisMonth.push(entry);
    } else {
      earlier.push(entry);
    }
  });
  return [
    { title: 'Today', data: today },
    { title: 'This Week', data: thisWeek },
    { title: 'This Month', data: thisMonth },
    { title: 'Earlier', data: earlier },
  ];
};

// action creator
export const toggleTouched = val => ({
  type: TOGGLE_TOUCHED_BOOL,
  payload: val,
});

// thunk
export const fetchUserNotifications = params => async dispatch => {
  dispatch({ type: FETCH_USER_NOTIFICATIONS });
  try {
    const response = await dispatch(
      UserService.notificationLogs.getNotifications({ ...params }),
    );
    const { unviewed: count } = response;
    await PushNotification.setApplicationIconBadgeNumber(count);
    Navigation.mergeOptions('notificationsTab', {
      bottomTab: {
        badge: formatBadgeCount(count),
      },
    });
    dispatch({
      type: RECEIVE_USER_NOTIFICATIONS,
      payload: {
        ...response,
        results: transformData(response.results),
      },
    });
    return response;
  } catch (err) {
    reportError(err);
    dispatch({
      type: USER_NOTIFICATIONS_FETCH_FAIL,
      payload: err,
    });
    return err;
  }
};

export const paginateNotifications = params => async dispatch => {
  dispatch({ type: FETCH_NEXT_NOTIFICATIONS_PAGE });
  try {
    const response = await dispatch(
      UserService.notificationLogs.getNotifications({ ...params }),
    );
    dispatch({
      type: RECIEVE_NEXT_NOTIFICATIONS_PAGE,
      payload: {
        ...response,
        results: transformData(response.results),
      },
    });
    return response;
  } catch (err) {
    reportError(err);
    dispatch({
      type: USER_NOTIFICATIONS_FETCH_FAIL,
      payload: err,
    });
    return err;
  }
};

export const refreshNotification = params => async dispatch => {
  dispatch({ type: REFRESH_USER_NOTIFICATIONS });
  try {
    const response = await dispatch(
      UserService.notificationLogs.getNotifications({ ...params }),
    );
    if (response.results.length > 0) {
      dispatch({
        type: APPEND_NEW_NOTIFICATIONS,
        payload: {
          ...response,
          results: transformData(response.results),
        },
      });
    }
    Navigation.mergeOptions('notificationsTab', {
      bottomTab: {
        badge: formatBadgeCount(response.unviewed),
      },
    });
    await PushNotification.setApplicationIconBadgeNumber(response.unviewed);
    return response;
  } catch (err) {
    reportError(err);
    dispatch({
      type: USER_NOTIFICATIONS_REFRESH_FAIL,
      payload: err,
    });
    return err;
  }
};

export const handleIncomingNotifications = () => async (dispatch, getState) => {
  const { notifications } = getState();
  const uid = getState().user.data.uuid;
  const data = notifications.reduce((acc, curr) => acc.concat(curr.data), []);
  if (data.length > 0) {
    const notification = data.shift();
    const responseFromRefresh = await this.props.dispatch(
      refreshNotification({
        uid,
        start_key: notification.id,
      }),
    );
    return responseFromRefresh;
  }
  const responseFromFetch = await this.props.dispatch(
    fetchUserNotifications({ uid, after: null, limit: 20 }),
  );
  return responseFromFetch;
};

export const touchNotification = id => async (dispatch, getState) => {
  const updatedNotification = await dispatch(
    UserService.notificationLogs.put({ id, touched: true }),
  );

  const { notifications } = getState();
  const results = notifications.results.reduce((acc, curr) => {
    const { title, data } = curr;
    const updatedData = data.map(
      notification =>
        notification.id === updatedNotification.id
          ? updatedNotification
          : notification,
    );
    return acc.concat({ title, data: updatedData });
  }, []);

  dispatch({
    type: UPDATE_TOUCHED_ITEM,
    payload: {
      results,
      notificationTouched: true,
    },
  });
  return results;
};

export const deleteUserNotification = (id, title) => async (
  dispatch,
  getState,
) => {
  const { notifications } = getState();
  await dispatch(UserService.notificationLogs.delete({ id }));
  const updatedResults = notifications.results.map(section => {
    if (section.title === title) {
      return {
        title,
        data: section.data.filter(item => item.id !== id),
      };
    }
    return section;
  });
  dispatch({
    type: REMOVE_DELETED_NOTIFICATION,
    payload: updatedResults,
  });
};

export const clearBadgeNumber = ids => async (dispatch, getState) => {
  const updatedNotifications = await dispatch(
    UserService.notificationLogs.readNotifications({}, { params: { ids } }),
  );
  const { unviewed: count } = updatedNotifications;
  const { notifications } = getState();
  const data = notifications.results.reduce(
    (acc, curr) => acc.concat(curr.data),
    [],
  );
  const newData = updatedNotifications.results;
  const updatedData = data.reduce((result, notification) => {
    const updatedNotification = newData.find(el => el.id === notification.id);
    if (updatedNotification !== undefined) {
      return result.concat(updatedNotification);
    }
    return result.concat(notification);
  }, []);

  if (updatedData.length > 0) {
    dispatch({
      type: RECEIVE_UPDATED_NOTIFICATIONS,
      payload: {
        results: transformData(updatedData),
        unviewed: count,
      },
    });
  }
  await PushNotification.setApplicationIconBadgeNumber(count);
  Navigation.mergeOptions('notificationsTab', {
    bottomTab: {
      badge: formatBadgeCount(count),
    },
  });
};
