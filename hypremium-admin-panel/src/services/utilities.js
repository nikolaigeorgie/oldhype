
// Sets the authorization token to a headers object and returns it
export const setHeaders = jwtToken => ({ headers: { Authorization: jwtToken } });

// Set request body
export const setBody = body => ({ body });
