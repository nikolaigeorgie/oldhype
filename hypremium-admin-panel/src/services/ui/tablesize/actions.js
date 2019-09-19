import { UPDATE_PAGE_SIZE } from './types';

function updatePage(size) {
  return {
    type: UPDATE_PAGE_SIZE,
    payload: size,
  };
}

export default updatePage;
