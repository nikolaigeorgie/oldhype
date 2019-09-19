import { combineReducers } from 'redux';

/* Reducers */
import dataReducer from './Data/reducer';
import sellerProfilesReducer from './SellerProfiles/reducer';
import settingsReducer from './Settings/reducer';
import supportTicketsReducer from './SupportTickets/reducer';
import transactionLogsReducer from './TransactionLogs/reducer';

export default combineReducers({
  data: dataReducer,
  sellerProfile: sellerProfilesReducer,
  settings: settingsReducer,
  supportTickets: supportTicketsReducer,
  transactionLogs: transactionLogsReducer,
});
