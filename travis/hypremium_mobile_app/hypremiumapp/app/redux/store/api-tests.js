/* Testing file for various api calls */
/* eslint-disable no-unused-vars */
import { loadAllData } from './bulk-loaders';

export function testAPIcalls() {
  return async dispatch => {
    console.log('=======================');
    console.log('START TESTING API CALLS');
    console.log('=======================');
    await dispatch(loadAllData());
    console.log('=====================');
    console.log('END TESTING API CALLS');
    console.log('=====================');
  };
}
