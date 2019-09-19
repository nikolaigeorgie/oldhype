import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../../themes/index';

export default StyleSheet.create({
  viewContainer: {
    flex: 1,
    zIndex: 1,
  },
  headerTextContainer: {
    flex: 1.3,
    paddingHorizontal: '10%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  headerText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
    textAlign: 'center',
    lineHeight: 18,
  },
  itemContentContainer: {
    flex: 4.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productPhoto: {
    height: '60%',
    width: '60%',
    marginBottom: '11%',
  },
  footerTextContainer: {
    flex: 0.6,
    width: '100%',
    maxWidth: 240,
    alignSelf: 'center',
  },
  footerText: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h12,
    color: Colors.darkCloud,
    textAlign: 'center',
    bottom: '2%',
  },
  price: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h4,
    position: 'absolute',
    bottom: '2%',
  },
});
