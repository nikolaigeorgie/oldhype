import { StyleSheet } from 'react-native';
import { Colors } from '../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  doneButton: {
    height: 33,
    width: 100,
    marginRight: 20,
  },
  preview: {
    flex: 6,
    backgroundColor: Colors.photoField,
  },
  photoGallery: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cameraButton: {
    width: 64,
    paddingHorizontal: 10,
    height: 64,
  },
  horizontalPhotosListItems: {
    height: 10,
    width: 10,
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'flex-start',
  },
  photosFlatList: {
    width: 130,
    marginLeft: 30,
  },
  photosListContainer: {
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: 20,
    marginTop: 5,
  },

  activePhotoItem: {
    height: 7,
    width: 7,
    borderRadius: 10,
    backgroundColor: 'white',
    borderColor: 'black',
    borderWidth: 1,
    opacity: 0.8,
    marginHorizontal: 4,
  },
  inactivePhotoItem: {
    height: 7,
    width: 7,
    borderRadius: 10,
    backgroundColor: 'black',
    borderColor: Colors.white,
    borderWidth: 1,
    opacity: 0.8,
    marginHorizontal: 4,
  },
});
