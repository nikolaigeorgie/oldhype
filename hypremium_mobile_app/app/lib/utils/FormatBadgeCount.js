const formatBadgeCount = count => {
  if (count === 0) return '';
  return count > 9 ? '9+' : `${count}`;
};

export default formatBadgeCount;
