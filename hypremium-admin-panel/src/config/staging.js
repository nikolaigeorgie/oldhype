export default {
  Auth: {
    // REQUIRED - Amazon Cognito Identity Pool ID
    identityPoolId: 'us-west-2:d22455a7-727d-4248-99a8-4a65c76cee1b',
    // REQUIRED - Amazon Cognito Region
    region: 'us-west-2',
    // OPTIONAL - Amazon Cognito User Pool ID
    userPoolId: 'us-west-2_4ZR3IuTgP',
    // OPTIONAL - Amazon Cognito Web Client ID
    userPoolWebClientId: '4162ovqq7lv53i989c73696qmp',
    // OPTIONAL - Enforce user authentication prior to accessing AWS resources or not
    mandatorySignIn: true,
  },
  API: {
    endpoints: [
      {
        name: 'inventory-service',
        endpoint: 'https://api-staging.hypremium.com/inventory',
      },
      {
        name: 'shipping-service',
        endpoint: 'https://api-staging.hypremium.com/shipping',
      },
      {
        name: 'static-service',
        endpoint: 'https://api-staging.hypremium.com/static',
      },
      {
        name: 'user-service',
        endpoint: 'https://api-staging.hypremium.com/user',
      },
    ],
  },
};
