import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Fonts } from '../../../../../themes/index';

const CONTAINER_HEIGHT = 45;
const IMAGE_DIMENSION = 15;
export default StyleSheet.create({
  containerView: {
    flex: 1,
    height: CONTAINER_HEIGHT,
    marginHorizontal: Scaled.screen.width * 0.05,
    marginBottom: Scaled.screen.width * 0.05,
    borderRadius: 10,
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  leftDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandLogo: {
    height: 30,
    width: 30,
  },
  detailsText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h10,
    marginLeft: 10,
  },
  checkMarkContainer: {
    alignItems: 'center',
    height: Scaled.screen.width * 0.1,
    width: Scaled.screen.width * 0.1,
    alignSelf: 'center',
  },
  deleteButtonContainer: {
    height: CONTAINER_HEIGHT,
    justifyContent: 'center',
  },
  deleteButtonImage: {
    height: IMAGE_DIMENSION,
    width: IMAGE_DIMENSION,
  },
});
