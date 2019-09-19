import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes';

const DIAMETER = Scaled.screen.width / 55;
export default StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    flex: 0.7,
    justifyContent: 'space-between',
    width: '88%',
    alignSelf: 'flex-start',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circle: {
    height: DIAMETER,
    width: DIAMETER,
    borderRadius: DIAMETER / 2,
    marginRight: 5,
  },
  statusText: {
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h12,
    color: Colors.white,
  },
  greenBG: {
    backgroundColor: Colors.green,
  },
  redBG: {
    backgroundColor: Colors.red,
  },
  greyBG: {
    backgroundColor: Colors.HLighterGray,
  },
});
