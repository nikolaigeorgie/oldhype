import { StyleSheet } from 'react-native';
import {
  ApplicationStyles,
  Colors,
  Fonts,
  Scaled,
} from '../../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '45%',
    width: '72%',
    backgroundColor: Colors.white,
    borderRadius: Scaled.screen.width / 45,
    paddingLeft: Scaled.screen.width * 0.04,
    paddingRight: Scaled.screen.width * 0.02,
    justifyContent: 'space-between',
    ...ApplicationStyles.lightWhiteShadow,
  },
  innerFlex: {
    flex: 1,
    flexDirection: 'row',
  },
  priceText: {
    flex: 1.4,
    fontSize: Scaled.fontSize.h5,
    fontFamily: Fonts.type.heavy,
    alignSelf: 'center',
    marginRight: 10,
  },
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: '75%',
    width: '100%',
    tintColor: Colors.HLighterGray,
  },
});
