import { UserService } from 'hypremium-sdk';

/* Actions */
export const RECEIVED_TRANSACTION_LOGS =
  'HP.USER.TRANSACTION_LOGS.RECEIVED_DATA';

export const RESET_TRANSACTION_LOGS =
  'HP.USER.TRANSACTION_LOGS.RESET_TRANSACTION_LOGS';

/* Action Creators */
const resetTransactionLogs = logs => ({
  type: RESET_TRANSACTION_LOGS,
  payload: logs,
});

const receivedTransactionLogs = logs => ({
  type: RECEIVED_TRANSACTION_LOGS,
  payload: logs,
});

/* Thunks */
export const refreshTransactionLogs = id => async dispatch => {
  const transactionLogs = await dispatch(
    UserService.transactionLogs.getTransactionLogs({
      id,
    }),
  );

  dispatch(resetTransactionLogs(transactionLogs));
};

export const getTransactionLogs = (id, offset) => async dispatch => {
  const transactionLogs = await dispatch(
    UserService.transactionLogs.getTransactionLogs({
      offset,
      id,
    }),
  );

  dispatch(receivedTransactionLogs(transactionLogs));
};
