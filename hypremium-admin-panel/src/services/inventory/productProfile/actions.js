export const GET_PRODUCT = 'GET_PRODUCT';
export const EDIT_PRODUCT = 'EDIT_PRODUCT';
export const GET_PRODUCT_SUCCESS = 'GET_PRODUCT_SUCCESS';
export const CLEAR_PRODUCT = 'CLEAR_PRODUCT';
export const UPDATE_PRODUCT_STATE = 'UPDATE_PRODUCT_STATE';
export const REJECT_PRODUCT = 'REJECT_PRODUCT';
export const DELETE_PRODUCT = 'DELETE_PRODUCT';
export const ADD_PRODUCT = 'ADD_PRODUCT';
export const UPDATE_STATE = 'UPDATE_STATE';
export const getProduct = id => ({
  type: GET_PRODUCT,
  id
});

export const clearProduct = () => ({
  type: CLEAR_PRODUCT
});

export const editProduct = product => ({
  type: EDIT_PRODUCT,
  product
});

export const updateProductState = (id, eventType) => ({
  type: UPDATE_PRODUCT_STATE,
  id,
  eventType
});

export const getProductSuccess = product => ({
  type: GET_PRODUCT_SUCCESS,
  product
});

export const deleteProduct = id => ({
  type: DELETE_PRODUCT,
  id
});

export const rejectProduct = id => ({
  type: REJECT_PRODUCT,
  id
});

export const addProduct = (product, callback) => ({
  type: ADD_PRODUCT,
  product,
  callback
});
