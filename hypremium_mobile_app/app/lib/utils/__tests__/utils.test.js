import { checkLegalName } from '../StringFormattingUtils';

test('Check legalname returns name without excess spacing', () => {
  expect(checkLegalName('         Vic           Frolov        ')).toEqual({
    isValid: true,
    userName: 'Vic Frolov',
    errorMessage: '',
  });
});

test('Return error if name is greater than 40 characters', () => {
  expect(
    checkLegalName('      McDuffinBeasly McMannonhdsdasdasdamstatess'),
  ).toEqual({
    isValid: false,
    userName: '      McDuffinBeasly McMannonhdsdasdasdamstatess',
    errorMessage: 'Name must be less or equal to 40 characters long.',
  });
});

test('Returns error if only one name is given', () => {
  expect(checkLegalName('         Vic                   ')).toEqual({
    isValid: false,
    userName: '         Vic                   ',
    errorMessage: 'You must provide two names, a first and a last.',
  });
});

test('Returns both error messages when appropriate', () => {
  expect(checkLegalName('McDuffinBeaslyMcMannonhdsdasdasdamstatessss')).toEqual(
    {
      isValid: false,
      userName: 'McDuffinBeaslyMcMannonhdsdasdasdamstatessss',
      errorMessage:
        'Name must be less or equal to 40 characters long. You must provide two names, a first and a last.',
    },
  );
});
