export const UPDATE_LISTING_STATE = 'UPDATE_LISTING_STATE';
export const GET_LISTING = 'GET_LISTING';
export const GET_LISTING_SUCCESS = 'GET_LISTING_SUCCESS';
export const DELETE_LISTING = 'DELETE_LISTING';
export const EDIT_LISTING = 'EDIT_LISTING';
export const RECEIVE_LISTING = 'RECEIVE_LISTING';

export const updateListingState = (id, eventType) => ({
  type: UPDATE_LISTING_STATE,
  id,
  eventType
});

export const getListing = id => ({
  type: GET_LISTING,
  id
});

export const deleteListing = id => ({
  type: DELETE_LISTING,
  id
});

export const getListingSuccess = listing => ({
  type: GET_LISTING_SUCCESS,
  listing
});

export const editListing = body => ({
  type: EDIT_LISTING,
  body
});

export const receiveEditedListing = listing => ({
  type: RECEIVE_LISTING,
  listing
});
