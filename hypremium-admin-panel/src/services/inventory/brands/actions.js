export const GET_BRANDS = 'GET_BRANDS';
export const GET_BRANDS_SUCCESS = 'GET_BRANDS_SUCCESS';

export const GET_BRAND = 'GET_BRAND';
export const GET_BRAND_SUCCESS = 'GET_BRAND_SUCCESS';

export const getBrands = () => ({
  type: GET_BRANDS,
});

export const getBrandsSuccess = (brands) => ({
  type: GET_BRANDS_SUCCESS,
  brands,
});

export const getBrand = (id) => ({
  type: GET_BRAND,
  id,
});

export const getBrandSuccess = (brand) => ({
  type: GET_BRAND_SUCCESS,
  brand,
});
