export const formatPhoneNumber = number => {
  if (number.length === 0) {
    return '';
  } else if (number.length < 3) {
    return `${number}`;
  } else if (number.length === 3) {
    return `(${number}) `;
  } else if (number.length >= 4 && number.length <= 6) {
    return `(${number.slice(0, 3)}) ${number.slice(3)}`;
  }

  return `(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6, 10)}`;
};

// Accepts a format of "(xyz) abc-asdf" and returns "123456789A"
export const unformatPhoneNumber = number => {
  const matches = number.length > 0 && number.match(/\d/g); // slices string to array;
  if (Array.isArray(matches)) {
    return matches.join('');
  }
  return '';
};

export const checkLegalName = name => {
  const matches = name.match(/\S+/g) || [];
  const length = matches.join('').length;
  const error = [];

  if (matches.length >= 2 && length <= 40) {
    return {
      isValid: true,
      userName: matches.join(' '),
      errorMessage: '',
    };
  }

  if (length > 40) {
    error.push('Name must be less or equal to 40 characters long.');
  }
  if (matches.length < 2) {
    error.push('You must provide two names, a first and a last.');
  }
  return {
    isValid: false,
    userName: name,
    errorMessage: error.join(' '),
  };
};

export const onlyDigitsRegex = /^\d+$/;
export const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
export const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/;
export const fullNameRegex = /^[^!@#$%^&*()+=[\]{};:'",<.>\/?~`_\\\|\d]+$/;
// username regex has other checks apart from this, to ensure a valid error message is shown, rather than just "Invalid username".
export const usernameRegex = /^[\w-$@]+$/;
