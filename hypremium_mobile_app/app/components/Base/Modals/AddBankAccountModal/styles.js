import { Dimensions, StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../themes/index';
import { deviceKeyboardHeight } from '../../../../lib/utils/DeviceUtils';

const screenWidth = Dimensions.get('window').width;
const buttonHeight = (deviceKeyboardHeight[Scaled.screen.height] || 291) + 15;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerStyle: {
    marginTop: 25,
    fontSize: 14,
    marginBottom: 5,
    fontFamily: Fonts.type.medium,
  },
  errorContainer: {
    width: '80%',
    marginLeft: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    marginTop: 25,
    fontSize: 12,
    fontFamily: Fonts.type.medium,
    color: Colors.error,
  },
  doneButtonText: {
    fontSize: 14,
    fontFamily: Fonts.type.medium,
    letterSpacing: 2,
  },
  doneButtonStyle: {
    position: 'absolute',
    bottom: buttonHeight,
    alignSelf: 'center',
    borderColor: 'black',
    borderWidth: 2,
    width: screenWidth * 0.4,
    height: 45,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
  },
});
