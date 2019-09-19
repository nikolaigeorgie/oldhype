import { UserService } from 'hypremium-sdk';
import PushNotification from 'react-native-push-notification';
import { Navigation } from 'react-native-navigation';
import { createAction, createRefreshAction } from '../../../lib/ReduxUtils';
import { notificationPaginatorBuilder } from '../../../lib/ReduxUtils/api-utils';
import { findDifference } from '../../../lib/utils/Iterators';
import {
  partitionNotifications,
  isRecent,
} from '../../../lib/utils/NotificationUtils';
import { filterUserData } from '../../../lib/AmplifyUtils/filters';
import formatBadgeCount from '../../../lib/utils/FormatBadgeCount';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';

/* Actions */
export const UPDATE_USER_LOCALLY = 'HP.USER.DATA.UPDATE_USER_LOCALLY';
export const RECEIVED_USER_DATA = 'HP.USER.DATA.RECEIVED_DATA';
export const RESET_USER_DATA = 'HP.USER.DATA.RESET_DATA';
export const RECEIVED_CREDIT_CARDS = 'HP.USER.DATA.RECEIVED_CREDIT_CARDS';
export const RESET_CREDIT_CARDS = 'HP.USER.DATA.RESET_CREDIT_CARDS';
export const RECEIVED_USER_FAVORITES = 'HP.USER.DATA.RECEIVED_USER_FAVORITES';

export const RESET_NOTIFICATIONS = 'HP.USER.DATA.RESET_NOTIFICATIONS';
export const RECEIVED_NOTIFICATIONS = 'HP.USER.DATA.RECEIVED_NOTIFICATIONS';
export const REMOVE_DELETED_NOTIFICATION =
  'HP.USER.DATA.REMOVE_DELETED_NOTIFICATION';
export const FETCH_UNVIEWED_NOTIFICATIONS =
  'HP.USER.DATA.FETCH_UNVIEWED_NOTIFICATIONS';
export const GET_CUSTOMER_TOKEN = 'HP.USER.DATA.FETCH_STRIPE_TOKEN';
export const POP_NOTIFICATIONS = 'HP.POP_NOTIFICATIONS';
export const UPDATE_DEFAULT_ADDRESS = 'HP.UPDATE_DEFAULT_ADDRESS';
export const CLEAR_BADGE_NUMBER = 'HP.USER.DATACLEAR_BADGE_NUMBER';
/* Action Creators */
export const receivedUserData = createAction(RECEIVED_USER_DATA);
export const resetUserData = createAction(RESET_USER_DATA);
export const receivedCreditCards = createAction(RECEIVED_CREDIT_CARDS);
export const resetCreditCards = createAction(RESET_CREDIT_CARDS);
export const receivedUserFavorites = createAction(RECEIVED_USER_FAVORITES);
export const removeDeletedNotification = createAction(
  REMOVE_DELETED_NOTIFICATION,
);
/* Thunks */
export const getUserData = id => async dispatch => {
  const user = await dispatch(UserService.users.get({ id }));
  return user;
};

export const createUserSettings = id => async dispatch => {
  const user = await dispatch(UserService.userSettings.post({ user_id: id }));
  return user;
};

export const submitDeviceToken = (id, userToken) => async dispatch => {
  const user = await dispatch(
    UserService.users.put({ id, device_tokens: userToken }),
  );
  return user;
};

export const getDeviceTokens = id => async dispatch => {
  const tokens = await dispatch(UserService.users.get({ id }));
  return tokens;
};

export const updateUserDefaultAddress = (id, addressId) => async dispatch => {
  const { default_address_id: payload } = await dispatch(
    UserService.users.put({ id, default_address_id: addressId }),
  );

  return dispatch({ type: UPDATE_DEFAULT_ADDRESS, payload });
};

/**
 * updateUser
 * @param {object} params: {
      "id": 1,
      ...any user attributes
     }
 */
export const updateUser = params => async dispatch => {
  try {
    return await dispatch(UserService.users.put(params));
  } catch (err) {
    reportError(err);
    return err;
  }
};

export const updateUserBrands = (id, brands) => async dispatch => {
  const user = await dispatch(UserService.users.put({ id, brand_ids: brands }));
  return user;
};

export const updateUserSizes = (id, sizes) => async dispatch => {
  const user = await dispatch(UserService.users.put({ id, ...sizes }));
  return user;
};

export const updateUserAvatar = (id, avatar) => async dispatch => {
  const user = await dispatch(UserService.users.put({ id, avatar }));
  return user;
};

export const uploadUserAvatar = avatar => async dispatch => {
  const user = await dispatch(UserService.users.uploadImage({ data: avatar }));
  return user;
};

export const listCards = id => async dispatch => {
  const cards = await dispatch(UserService.users.getCards({ id }));
  return cards;
};

export const updateStateLocally = params => ({
  type: UPDATE_USER_LOCALLY,
  payload: params,
});

export const chargeCard = (
  cardID,
  buyerUserID,
  buyerAddressID,
  listingId,
) => async dispatch => {
  const chargedCard = await dispatch(
    UserService.users.chargeCard({
      card_id: cardID,
      buyer_user_id: buyerUserID,
      buyer_address_id: buyerAddressID,
      listing_id: listingId,
    }),
  );

  return chargedCard;
};

export const updateUserFavorites = (id, pid) => async dispatch => {
  const user = await dispatch(
    UserService.users.updateFavorites(null, { params: { id, pid } }),
  );

  await dispatch(receivedUserFavorites(user.favorite_ids));
};

export const updateUserSignUpAttributes = (
  id,
  username,
  fullName,
  email,
) => async dispatch => {
  const user = await dispatch(
    UserService.users.put({
      id,
      preferred_username: username,
      full_name: fullName,
      email,
    }),
  );
  const userData = filterUserData(user);
  dispatch(receivedUserData(userData));
  return user;
};

export const refreshCreditCards = createRefreshAction({
  reset: resetCreditCards,
  request: listCards,
  receive: receivedCreditCards,
});

export const addCard = (email, cardToken, id) => async dispatch => {
  const user = await dispatch(
    UserService.users.addCard(
      { email, card_token: cardToken },
      { params: { id } },
    ),
  );
  return user;
};

export const updateCard = (billingAddress, cardToken, id) => async dispatch => {
  const user = await dispatch(
    UserService.users.updateCard(
      {
        ...billingAddress,
        card_id: cardToken,
      },
      { params: { id } },
    ),
  );
  return user;
};

export const updateCardInRedux = (
  billingAddress,
  cardToken,
  cards,
) => async dispatch => {
  const updatedCards = cards;
  cards.map((card, index) => {
    if (card.card_id === cardToken) {
      const updatedCard = { ...card, ...billingAddress };
      updatedCards[index] = updatedCard;
      dispatch({ type: RECEIVED_CREDIT_CARDS, payload: updatedCards });
    }
    return cards;
  });
};

export const setDefaultCard = (id, cardID) => async dispatch => {
  const paymentOptions = await dispatch(
    UserService.users.setDefaultCard({ card_id: cardID }, { params: { id } }),
  );

  await dispatch({ type: RECEIVED_CREDIT_CARDS, payload: paymentOptions });
};

export const deleteCard = (cardId, id) => async dispatch => {
  await dispatch(
    UserService.users.deleteCard({ card_id: cardId }, { params: { id } }),
  );
};

// NOTIFICATIONS
export const deleteNotification = (id, notifications) => async dispatch => {
  const deletedNotifications = await dispatch(
    UserService.notificationLogs.delete({ id }),
  );
  const inRecentGroup = isRecent(deletedNotifications);
  let { new: recent, earlier } = notifications;

  if (inRecentGroup) {
    recent = recent.filter(notification => notification.id !== id);
  } else {
    earlier = earlier.filter(notification => notification.id !== id);
  }

  await dispatch(removeDeletedNotification({ new: recent, earlier }));
  return deletedNotifications;
};

export const readNotifications = ids => async dispatch => {
  const notifications = await dispatch(
    UserService.notificationLogs.readNotifications({}, { params: { ids } }),
  );

  await dispatch({
    type: FETCH_UNVIEWED_NOTIFICATIONS,
    payload: notifications.unviewed,
  });
  const { unviewed: count } = notifications;
  Navigation.mergeOptions('notificationsTab', {
    bottomTab: {
      badge: formatBadgeCount(count),
    },
  });
  await PushNotification.setApplicationIconBadgeNumber(notifications.unviewed);
  return notifications;
};

export const getNotifications = uid => async dispatch => {
  const notifications = await dispatch(
    UserService.notificationLogs.getNotifications({ uid }),
  );
  const [recent, earlier] = partitionNotifications(
    notifications.results,
    notifications.unviewed,
  );

  await dispatch({
    type: FETCH_UNVIEWED_NOTIFICATIONS,
    payload: notifications.unviewed,
  });
  const { unviewed: count } = notifications;
  Navigation.mergeOptions('notificationsTab', {
    bottomTab: {
      badge: formatBadgeCount(count),
    },
  });
  await PushNotification.setApplicationIconBadgeNumber(notifications.unviewed);

  return { new: recent, earlier };
};

export const getNotificationsRaw = (...params) => async dispatch => {
  const notifications = await dispatch(
    UserService.notificationLogs.getNotifications(...params),
  );
  return notifications;
};

export const resetNotifications = createAction(RESET_NOTIFICATIONS);
export const receivedNotifications = createAction(RECEIVED_NOTIFICATIONS);

export const refreshNotificationsTask = {
  reset: resetNotifications,
  request: getNotifications,
  receive: receivedNotifications,
};

export const refreshNotifications = createRefreshAction(
  refreshNotificationsTask,
);

export const touchNotification = (id, notifications) => async dispatch => {
  const touchedNotification = await dispatch(
    UserService.notificationLogs.put({ id, touched: true }),
  );
  const inRecentGroup = isRecent(touchedNotification);
  const { new: recent, earlier } = notifications;
  const updater = inRecentGroup ? recent : earlier;

  for (let i = 0; i < updater.length; i += 1) {
    if (updater[i].id === touchedNotification.id) {
      updater[i] = touchedNotification;
      break;
    }
  }

  const updatedNotifications = {
    new: recent,
    earlier,
  };

  await dispatch({
    type: RECEIVED_NOTIFICATIONS,
    payload: updatedNotifications,
  });

  return touchedNotification;
};

export const fetchUnviewedNotifications = uid => async dispatch => {
  const { unviewed } = await dispatch(getNotifications(uid));
  // TODO: set badgecount number to unviewed if current implementation isn't sufficient enough
  return dispatch({ type: FETCH_UNVIEWED_NOTIFICATIONS, payload: unviewed });
};

export const createNotificationsPaginator = notificationPaginatorBuilder({
  ...refreshNotificationsTask,
  request: getNotificationsRaw,
});

export const popToFetchNotifications = (uid, oldRecent) => async dispatch => {
  const { new: newRecent } = await dispatch(getNotifications(uid));

  const newData = await findDifference(newRecent, oldRecent);
  await dispatch({ type: POP_NOTIFICATIONS, payload: newData });
  return newData;
};
