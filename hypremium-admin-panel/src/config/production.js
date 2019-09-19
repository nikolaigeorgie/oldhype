//PRODUCTION STAGE CONFIG
export default {
  Auth: {
    // REQUIRED - Amazon Cognito Identity Pool ID
    identityPoolId: 'us-west-2:d22455a7-727d-4248-99a8-4a65c76cee1b',
    // REQUIRED - Amazon Cognito Region
    region: 'us-west-2',
    // OPTIONAL - Amazon Cognito User Pool ID
    userPoolId: 'us-west-2_fqhsTEduR',
    // OPTIONAL - Amazon Cognito Web Client ID
    userPoolWebClientId: '2mpsr31n9tm76rdt9mjg0pf4cu',
    // OPTIONAL - Enforce user authentication prior to accessing AWS resources or not
    mandatorySignIn: true,
  },
  API: {
    endpoints: [
      {
        name: 'inventory-service',
        endpoint: 'https://api.hypremium.com/inventory',
      },
      {
        name: 'shipping-service',
        endpoint: 'https://api.hypremium.com/shipping',
      },
      {
        name: 'static-service',
        endpoint: 'https://api.hypremium.com/static',
      },
      {
        name: 'user-service',
        endpoint: 'https://api.hypremium.com/user',
      },
    ],
  },
};
