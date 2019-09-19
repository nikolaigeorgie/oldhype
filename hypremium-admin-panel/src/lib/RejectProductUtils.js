import { API, Auth } from 'aws-amplify';
import { setHeaders, setBody } from '../services/utilities';

const API_NAME = 'shipping-service';
const PATH = '/orders';
const rejectStatePath = id => `${PATH}/${id}/state/warehouse_reject`;

export const addRejectionNotes = async body => {
  try {
    const session = await Auth.currentSession();
    const params = {
      ...setHeaders(session.idToken.jwtToken),
      ...setBody(body)
    };
    const response = await API.put(API_NAME, PATH, params);
    return response;
  } catch (error) {
    return error;
  }
};

export const rejectOrder = async id => {
  try {
    const session = await Auth.currentSession();
    const params = setHeaders(session.idToken.jwtToken);
    const response = await API.get(API_NAME, rejectStatePath(id), params);
    return response;
  } catch (error) {
    return error;
  }
};

export const asyncProgress = (promises, callback) => {
  let d = 0;
  callback(0);
  promises.forEach(p => {
    p.then(() => {
      d++;
      callback((d * 100) / promises.length);
    });
  });
  return Promise.all(promises.map(p => p.catch(e => e)));
};
