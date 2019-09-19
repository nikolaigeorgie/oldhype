import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../../../../../themes/index';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const BORDER_RADIUS = CARD_WIDTH / 40;

export default StyleSheet.create({
  absoluteBackgroundContainer: {
    flex: 1,
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    top: 0,
  },
  container: {
    borderRadius: BORDER_RADIUS,
    flex: 1,
  },
  featuredContainer: {
    width: Scaled.screen.width,
    height: Scaled.screen.height * 0.66,
    zIndex: 1,
    backgroundColor: 'white',
    alignSelf: 'center',
    borderTopRightRadius: Scaled.screen.width * 0.05,
    borderTopLeftRadius: Scaled.screen.width * 0.05,
  },
  featuredHeader: {
    flex: 1,
    marginTop: Scaled.screen.width * 0.1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Scaled.screen.width * 0.04,
    alignItems: 'center',
  },
  brandLogo: {
    height: Scaled.screen.width * 0.1,
    width: Scaled.screen.width * 0.1,
  },
  productName: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h8,
    width: '60%',
  },
  category: {
    color: 'grey',
    fontFamily: Fonts.type.medium,
    paddingLeft: Scaled.screen.width * 0.04,
    marginTop: Scaled.screen.width * 0.04,
  },
  description: {
    marginTop: Scaled.screen.width * 0.04,
    paddingHorizontal: Scaled.screen.width * 0.04,
    backgroundColor: 'white',
    lineHeight: Scaled.screen.width * 0.09,
  },
  productContainer: {
    marginBottom: Scaled.screen.height * 0.0369,
  },
});
