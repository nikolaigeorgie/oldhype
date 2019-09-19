import { StyleSheet } from 'react-native';
import {
  ApplicationStyles,
  Colors,
  Fonts,
  Scaled,
} from '../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {},
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Scaled.settingsNavBarHeight.height,
  },
  image: {
    width: Scaled.screen.width * 0.8,
    height: Scaled.screen.height * 0.3,
  },
  blurbContainer: {
    marginTop: Scaled.screen.width * 0.05,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blurbText: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
    color: Colors.HDarkGray,
  },
  toggleAndLabelContainer: {
    flexDirection: 'row',
    width: '82%',
    alignSelf: 'center',
    marginTop: Scaled.screen.width * 0.12,
  },
  labelContainer: {
    flex: 5,
  },
  labelText: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
  },
  labelBlurbText: {
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h11,
    color: Colors.HDarkGray,
  },
  toggleContainer: {
    flex: 1,
  },
  loaderContainer: {
    width: '20%',
    height: '27%',
    alignSelf: 'center',
  },
});
