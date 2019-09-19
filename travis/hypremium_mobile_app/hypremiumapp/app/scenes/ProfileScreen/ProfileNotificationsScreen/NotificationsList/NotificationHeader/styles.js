import { StyleSheet } from 'react-native';
import { Fonts, Colors, Scaled } from '../../../../../themes';

const LINE_WIDTH = '90%';

export default StyleSheet.create({
  container: {
    height: Scaled.screen.height / 12,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  headerText: {
    fontSize: Scaled.fontSize.h9,
    fontFamily: Fonts.type.black,
    marginLeft: Scaled.screen.width / 55,
    width: LINE_WIDTH,
  },
  line: {
    height: 0.5,
    width: LINE_WIDTH,
    backgroundColor: Colors.HLighterGray,
    marginTop: Scaled.screen.height / 100,
  },
  spacer: {
    height: Scaled.screen.height / 80,
    width: '100%',
  },
});
