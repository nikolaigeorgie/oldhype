import qs from 'qs';

export const getPageNumber = (q) => parseInt(qs.parse(q, { ignoreQueryPrefix: true }).page, 10);
export const getSearchQuery = (q) => qs.parse(q, { ignoreQueryPrefix: true }).q;
export const getSortString = (q) => qs.parse(q, { ignoreQueryPrefix: true }).sort_string;
export const getSortOrder = (q) => qs.parse(q, { ignoreQueryPrefix: true }).sort_order;
export const getSubcategoryFilter = (q) => qs.parse(q, { ignoreQueryPrefix: true }).subcategories;
export const getStateFilter = (q) => qs.parse(q, { ignoreQueryPrefix: true }).state;
export const getStripeFilter = (q) => qs.parse(q, { ignoreQueryPrefix: true }).stripe;