import sellersMiddleware from './sellers/middleware.js';
import sellerProfileMiddleware from './sellerProfile/middleware.js';
import usersMiddleware from './users/middleware.js';
import userProfileMiddleware from './userProfile/middleware.js';

export default [
  sellersMiddleware,
  sellerProfileMiddleware,
  usersMiddleware,
  userProfileMiddleware,
];
