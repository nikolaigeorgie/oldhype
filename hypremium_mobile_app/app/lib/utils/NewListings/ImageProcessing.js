import { uploadListingPhoto } from '../../../redux/Inventory/Listings/actions';

export const listingImageTypes = [
  'Front',
  'Back',
  'Side',
  'Packaging',
  'Defect',
  'Tags',
];

// Verifies the amount of taken photos, and returns true or false if length is correct;
export const areAllPhotosTaken = async userPhotos => {
  const remainingPhotos = userPhotos.filter(photo =>
    listingImageTypes.includes(photo.base64 || photo.url),
  );
  return remainingPhotos.length > 0;
};

export const processListingPhotos = async (userPhotos, dispatch) => {
  if (areAllPhotosTaken(userPhotos)) {
    const photoRequests = await userPhotos.map(async photo => {
      const { url } = await dispatch(uploadListingPhoto(photo.base64));
      return {
        url,
        title: photo.title,
      };
    });

    const photos = await Promise.all(photoRequests);
    return photos;
  }
  return [];
};
