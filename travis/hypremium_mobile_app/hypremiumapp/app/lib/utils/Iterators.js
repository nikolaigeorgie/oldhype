export const findDifference = (newRecent, oldRecent) => {
  if (newRecent.length === 0) return [];

  const index = newRecent.findIndex(item => item.id === oldRecent[0].id);
  return index < 0 ? [] : newRecent.slice(0, index);
};
