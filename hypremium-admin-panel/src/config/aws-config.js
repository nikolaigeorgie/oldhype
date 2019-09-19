// // DEV STAGE CONFIG
// export default {
//   Auth: {
//     // REQUIRED - Amazon Cognito Identity Pool ID
//     identityPoolId: 'us-west-2:8b255950-aa9d-4436-ac38-8e95053a2ebe',
//     // REQUIRED - Amazon Cognito Region
//     region: 'us-west-2',
//     // OPTIONAL - Amazon Cognito User Pool ID
//     userPoolId: 'us-west-2_abHAddShn',
//     // OPTIONAL - Amazon Cognito Web Client ID
//     userPoolWebClientId: 'm5200f42f1ad6i41n24afm5av',
//     // OPTIONAL - Enforce user authentication prior to accessing AWS resources or not
//     mandatorySignIn: true,
//   },
//   API: {
//     endpoints: [
//       {
//         name: 'inventory-service',
//         endpoint: 'https://j3i0fitybb.execute-api.us-west-2.amazonaws.com/dev',
//       },
//       {
//         name: 'shipping-service',
//         endpoint: 'https://zs5xnunbsd.execute-api.us-west-2.amazonaws.com/dev',
//       },
//       {
//         name: 'static-service',
//         endpoint: 'https://10ensm3zd6.execute-api.us-west-2.amazonaws.com/dev',
//       },
//       {
//         name: 'user-service',
//         endpoint: 'https://mkacu7cc9g.execute-api.us-west-2.amazonaws.com/dev',
//       },
//     ],
//   },
// };

// STAGING STAGE CONFIG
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
// import production from './production';
// import staging from './staging';
//
// export default (process.env.NODE_ENV === 'development' ? staging : production);
