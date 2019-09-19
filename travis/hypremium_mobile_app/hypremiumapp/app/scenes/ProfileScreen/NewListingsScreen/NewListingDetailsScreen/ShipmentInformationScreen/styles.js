import { StyleSheet, Dimensions } from 'react-native';
import { Fonts } from '../../../../../themes';

const { height } = Dimensions.get('window');
const imageHeight = height * 0.5;
const imageWidth = (imageHeight / 225) * 150;

export default StyleSheet.create({
  containerView: {
    flex: 1,
    alignItems: 'center',
  },
  trackingContainer: {
    flex: 12,
    width: '80%',
    alignItems: 'center',
    marginTop: 10,
  },
  trackingTitle: {
    fontSize: 25,
    fontFamily: Fonts.type.black,
    fontWeight: '900',
    marginBottom: 35,
  },
  imageContainer: {
    paddingHorizontal: 7,
    paddingVertical: 15,
    marginTop: 35,
    backgroundColor: 'white',
    borderRadius: 7,
    shadowColor: '#bbb',
    shadowOpacity: 1,
    shadowRadius: 15,
  },
  bottomButtonContainer: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  shippingLabel: {
    height: imageHeight,
    width: imageWidth,
  },
});
