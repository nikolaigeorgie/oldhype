import { offlineActionTypes } from 'react-native-offline';
import { NetInfo } from 'react-native';

async function internetChecker(dispatch) {
  NetInfo.getConnectionInfo().then(connectionInfo => {
    const { type } = connectionInfo;
    if (type === 'none' || type === 'unknown') {
      dispatch({
        type: offlineActionTypes.CONNECTION_CHANGE,
        payload: false,
      });
      setTimeout(async () => {
        await internetChecker(dispatch);
      }, 3000);
    } else if (type === 'wifi' || type === 'cellular') {
      dispatch({
        type: offlineActionTypes.CONNECTION_CHANGE,
        payload: true,
      });
      setTimeout(async () => {
        await internetChecker(dispatch);
      }, 5000);
    }
  });
}

export default internetChecker;
