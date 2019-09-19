import { validatePassword } from '../Validators';

test('Password validation: long enough, only lowercase', () => {
  expect(validatePassword('palindrome')).toEqual({
    passwordError: 'Must contain one number, upper, and lower character',
    passwordIsValid: false,
  });
});

test('Password validation: too short', () => {
  expect(validatePassword('pass')).toEqual({
    passwordError: 'Password must be 8 characters',
    passwordIsValid: false,
  });
});
