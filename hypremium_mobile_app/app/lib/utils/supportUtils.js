import Intercom from 'react-native-intercom';
import { reportError } from './ErrorHandling/ErrorHandling';

export const contactSupportWithOrder = (title, orderNumber) => {
  // TODO : clarify if necessary to one day start ticket with title and order number
  try {
    Intercom.displayConversationsList();
  } catch (err) {
    reportError(err);
  }
};

export const updateIntercomUser = user => {
  try {
    Intercom.updateUser({
      user_id: user.data.uuid,
      name: user.data.fullName,
      email: user.data.email,
      custom_attributes: {
        seller_profile_id: user.sellerProfile.id,
        seller_profile_state: user.sellerProfile.state,
      },
    });
  } catch (err) {
    reportError(err);
  }
};

export const registerIntercomUser = async user => {
  try {
    await Intercom.registerIdentifiedUser({
      user_id: user.data.uuid,
      name: user.data.fullName,
      email: user.data.email,
    });
    await updateIntercomUser(user);
  } catch (err) {
    // TODO : HANDLE FAILURE TO REGISTER FOR INTERCOM
    reportError(err);
  }
};
