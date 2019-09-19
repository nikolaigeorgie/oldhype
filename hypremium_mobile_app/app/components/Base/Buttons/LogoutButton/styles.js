import { StyleSheet } from 'react-native';
import { ApplicationStyles, Fonts, Scaled } from '../../../../themes';

const BUTTON_WIDTH = Scaled.screen.width * 0.3;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: BUTTON_WIDTH,
    height: BUTTON_WIDTH * 0.35,
    backgroundColor: '#fff',
    marginTop: BUTTON_WIDTH / 5,
    bottom: Scaled.screen.height * 0.015,
    borderRadius: 20,
    ...ApplicationStyles.lightWhiteShadow,
  },
  buttonContainer: {
    flex: 1,
  },
  image: {
    height: BUTTON_WIDTH / 7.25,
    width: BUTTON_WIDTH / 7.25,
    marginRight: 8,
    tintColor: '#4a4a4a',
  },
  text: {
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h9,
    color: '#4a4a4a',
  },
});
