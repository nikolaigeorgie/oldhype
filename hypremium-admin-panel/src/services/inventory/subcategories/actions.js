export const GET_SUBCATEGORIES = 'GET_SUBCATEGORIES';
export const GET_SUBCATEGORIES_SUCCESS = 'GET_SUBCATEGORIES_SUCCESS';

export const getSubcategories = () => ({
  type: GET_SUBCATEGORIES,
});

export const getSubcategoriesSuccess = (subcategories) => ({
  type: GET_SUBCATEGORIES_SUCCESS,
  subcategories,
});
