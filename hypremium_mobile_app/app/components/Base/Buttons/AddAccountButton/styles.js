import { StyleSheet } from 'react-native';
import { Scaled, ApplicationStyles, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    height: Scaled.screen.width / 8,
    marginHorizontal: Scaled.screen.width * 0.05,
    marginBottom: Scaled.screen.width * 0.05,
    borderRadius: 10,
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: Scaled.screen.width * 0.03,
  },
  leftDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
  },
  detailsText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    marginLeft: 10,
  },
});
