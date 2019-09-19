export const normalAnimation = {
  duration: 300,
  create: {
    type: 'linear',
    property: 'opacity',
  },
  update: {
    type: 'linear',
    property: 'opacity',
  },
  delete: {
    type: 'linear',
    property: 'opacity',
  },
};

export const springAnimation = {
  duration: 600,
  create: {
    type: 'spring',
    springDamping: 0.67,
    property: 'opacity',
  },
  update: {
    type: 'spring',
    springDamping: 0.67,
    property: 'opacity',
  },
  delete: {
    type: 'spring',
    springDamping: 0.67,
    property: 'opacity',
  },
};

export const lightSpringAnimation = {
  duration: 600,
  create: {
    type: 'spring',
    springDamping: 0.87,
    property: 'opacity',
  },
  update: {
    type: 'spring',
    springDamping: 0.87,
    property: 'opacity',
  },
  delete: {
    type: 'spring',
    springDamping: 0.87,
    property: 'opacity',
  },
};

export const checkoutAnimation = duration => {
  return {
    duration,
    create: {
      type: 'spring',
      springDamping: 0.87,
      property: 'scaleXY',
    },
    update: {
      type: 'spring',
      springDamping: 0.87,
      property: 'scaleXY',
    },
    delete: {
      type: 'spring',
      springDamping: 0.87,
      property: 'scaleXY',
    },
  };
};
