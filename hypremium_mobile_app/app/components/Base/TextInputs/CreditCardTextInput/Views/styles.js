import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../../themes';

const PADDING_FOR_LABEL = 32;
const LABEL_SIZE = 20;

export default StyleSheet.create({
  containerView: {
    marginHorizontal: Scaled.screen.width / 15,
  },
  inputContainerStyle: {
    paddingLeft: PADDING_FOR_LABEL * 1.1,
  },
  inputText: {
    fontFamily: Fonts.type.system,
    fontSize: Scaled.fontSize.h9,
    color: Colors.black,
    letterSpacing: 0.3,
  },
  inputLabel: {
    fontFamily: Fonts.type.medium,
  },
  accessoryStyle: {
    height: LABEL_SIZE,
    width: LABEL_SIZE,
    tintColor: 'black',
  },
  flipCardContainer: {
    position: 'absolute',
    left: 0,
    top: PADDING_FOR_LABEL,
  },
  flipCard: {
    height: LABEL_SIZE * 1.4,
    width: LABEL_SIZE * 1.4,
    borderWidth: 0,
  },
  accessoryViewLeft: {
    height: '100%',
    width: '100%',
  },
});
