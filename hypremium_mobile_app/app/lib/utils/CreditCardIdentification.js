import { Images } from '../../themes';

export const identifyCreditCard = (firstTwoDigits, isWhite) => {
  const firstDigit = firstTwoDigits.slice(0, 1);
  const secondDigit = firstTwoDigits.slice(1, 2);

  if (firstDigit === '3') {
    if (secondDigit === '4' || secondDigit === '7') {
      return isWhite
        ? Images.americanExpressCardWhite
        : Images.americanExpressCard;
    } else if (
      secondDigit === '0' ||
      secondDigit === '3' ||
      secondDigit === '6' ||
      secondDigit === '8'
    ) {
      return isWhite ? Images.dinersClubCardWhite : Images.dinersClubCard;
    }
  } else if (firstDigit === '4') {
    return isWhite ? Images.visaCardWhite : Images.visaCard;
  } else if (firstDigit === '5') {
    return isWhite ? Images.masterCardWhite : Images.masterCard;
  } else if (firstDigit === '6') {
    return isWhite ? Images.discoverCard : Images.discoverCard;
  }

  return isWhite ? null : Images.cardIcon;
};

export const identifyCreditCardByString = (cardTitle, isWhite) => {
  if (cardTitle === 'Visa') {
    return isWhite ? Images.visaCardWhite : Images.visaCard;
  } else if (cardTitle === 'MasterCard') {
    return isWhite ? Images.masterCardWhite : Images.masterCard;
  } else if (cardTitle === 'American Express') {
    return isWhite
      ? Images.americanExpressCardWhite
      : Images.americanExpressCard;
  } else if (cardTitle === 'Discover') {
    return isWhite ? Images.discoverCardWhite : Images.discoverCard;
  } else if (cardTitle === 'Diners Club') {
    return isWhite ? Images.dinersClubCardWhite : Images.dinersClubCard;
  }

  return Images.cardIcon;
};

export const returnCreditCardProviderString = firstTwoDigits => {
  const [firstDigit, secondDigit] = firstTwoDigits;

  if (firstDigit === '3') {
    if (secondDigit === '4' || secondDigit === '7') {
      return 'amex';
    } else if (
      secondDigit === '0' ||
      secondDigit === '3' ||
      secondDigit === '6' ||
      secondDigit === '8'
    ) {
      return 'dinersClub';
    }
  } else if (firstDigit === '4') {
    return 'visa';
  } else if (firstDigit === '5') {
    return 'mastercard';
  } else if (firstDigit === '6') {
    return 'discover';
  }

  return '';
};

export const isAmexCard = firstTwoDigits =>
  returnCreditCardProviderString(firstTwoDigits) === 'amex';

export const formatCreditCard = cardNumbers => {
  let formattedCardNumber = '';
  for (let i = 0; i < cardNumbers.length; i += 1) {
    if (i % 4 === 0 && i !== 0) {
      formattedCardNumber += ' ';
    }

    formattedCardNumber += cardNumbers[i];
  }
  return formattedCardNumber;
};
