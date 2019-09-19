import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../themes';

const SCREEN_HEIGHT = Scaled.screen.height;
const IMAGE_HEIGHT = SCREEN_HEIGHT / 2.5;
const IMAGE_WIDTH = SCREEN_HEIGHT / 2.5;

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  bodyContainer: {
    flex: 1,
    justifyContent: 'space-between',
    marginTop: -Scaled.screen.height * 0.05,
  },
  buttonContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemDetailContainer: {
    flex: 5,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  sizePickerContainer: {
    flex: 2,
    justifyContent: 'center',
  },
  itemImage: {
    height: IMAGE_HEIGHT,
    width: IMAGE_WIDTH,
  },
  imageContainer: {
    height: IMAGE_HEIGHT,
    width: IMAGE_WIDTH,
  },
  itemName: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h6,
    textAlign: 'center',
    width: Scaled.screen.width * 0.9,
  },
});
