//
export const roundToFixed = num =>
  (Math.round((num * 100).toFixed(2)) / 100).toFixed(2);

export const roundToTenthsPlace = num =>
  (Math.round((num * 100).toFixed(2)) / 100).toFixed(1);
