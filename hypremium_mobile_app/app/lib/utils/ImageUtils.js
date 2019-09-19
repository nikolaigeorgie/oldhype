export const safeImage = photos => {
  if (Array.isArray(photos) && photos.length > 0) {
    return photos[0];
  }
  // TODO replace empty string to default image
  return '';
};
