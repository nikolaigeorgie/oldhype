import {
  emailRegex,
  fullNameRegex,
  passwordRegex,
  usernameRegex,
  checkLegalName,
} from '../StringFormattingUtils';

export const validatePassword = password => {
  let passwordIsValid = false;
  let passwordError = '';

  if (password.length === 0) {
    passwordError = '';
  } else if (password.length <= 7) {
    passwordError = 'Password must be 8 characters';
  } else if (!passwordRegex.test(password)) {
    passwordError = 'Must contain one number, upper, and lower character';
  } else {
    passwordIsValid = true;
  }

  return { passwordIsValid, passwordError };
};

export const validateConfirmPassword = (password, confirmedPassword) => {
  let confirmPasswordIsValid = false;
  let confirmPasswordError = '';

  if (password !== confirmedPassword) {
    confirmPasswordError = 'Passwords must match';
  } else {
    confirmPasswordIsValid = true;
  }

  return { confirmPasswordIsValid, confirmPasswordError };
};

export const validateEmail = email => {
  let emailIsValid = false;
  let emailError = '';

  if (email.length === 0) {
    emailError = '';
  } else if (!emailRegex.test(email)) {
    emailError = 'Invalid email format';
  } else {
    emailIsValid = true;
  }

  return { emailIsValid, emailError };
};

export const fullNameValidator = fullName => {
  let fullNameIsValid = false;
  let fullNameError = '';

  if (fullName.length === 0) {
    fullNameError = '';
  } else if (!fullNameRegex.test(fullName)) {
    fullNameError = 'No special characters';
  } else {
    const { isValid, errorMessage } = checkLegalName(fullName);
    fullNameError = errorMessage;
    fullNameIsValid = isValid;
  }

  return { fullNameIsValid, fullNameError };
};

export const usernameValidator = username => {
  let usernameIsValid = false;
  let usernameError = '';

  if (username.length === 0) {
    usernameError = '';
  } else if (username.length > 20) {
    usernameError = 'Username is too long';
  } else if (username.length < 4) {
    usernameError = 'Username is too short';
  } else if (username.includes('-')) {
    usernameError = 'Cannot contain hyphens';
  } else if (username.includes('_')) {
    usernameError = 'Cannot contain underscores';
  } else if (!usernameRegex.test(username)) {
    usernameError = 'Username contains invalid characters';
  } else {
    usernameIsValid = true;
  }

  return { usernameIsValid, usernameError };
};
