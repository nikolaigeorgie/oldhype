import { UPDATE_PAGE_SIZE } from './types';

const initialState = {
  pageSize: 100,
};

function tableSize(state = initialState, action) {
  const { type, payload } = action;
  switch (type) {
    case UPDATE_PAGE_SIZE:
      return {
        pageSize: payload,
      };
    default:
      return state;
  }
}

export default tableSize;
