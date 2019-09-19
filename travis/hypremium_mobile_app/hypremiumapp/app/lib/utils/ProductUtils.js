/* Categories */
export const isShoes = category => category === 'Shoes';
export const isTops = category => category === 'Tops';
export const isBottoms = category => category === 'Bottoms';
export const isOuterwear = category => category === 'Outerwear';

export const unabbreviateSize = input => {
  const sizes = {
    XS: 'EXTRA SMALL',
    S: 'SMALL',
    M: 'MEDIUM',
    L: 'LARGE',
    XL: 'EXTRA LARGE',
    XXL: 'XXL',
  };

  return sizes[input] ? sizes[input] : input;
};

export const unabbreviateSizeLowerCase = input => {
  const sizes = {
    XS: 'Extra Small',
    S: 'Small',
    M: 'Medium',
    L: 'Large',
    XL: 'Extra Large',
    XXL: 'XXL',
  };

  return sizes[input] ? sizes[input] : input;
};

export const abbreviateSize = input => {
  const sizes = {
    'EXTRA SMALL': 'XS',
    SMALL: 'S',
    MEDIUM: 'M',
    LARGE: 'L',
    'EXTRA LARGE': 'XL',
    'EXTRA EXTRA LARGE': 'XXL',
  };

  return sizes[input] ? sizes[input] : input;
};

/* Formatting */
export const formatPrice = price =>
  price % 1 !== 0 ? price.toFixed(2) : price;
