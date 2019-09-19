import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../../themes';

const DIAMETER = Scaled.screen.width / 8;
export default StyleSheet.create({
  listContainer: {
    flex: 1,
  },
  itemContainer: {
    height: Scaled.screen.width / 5,
    padding: Scaled.screen.width / 35,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.HLightestGray,
  },
  leftView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierImage: {
    width: '60%',
    height: '60%',
    tintColor: Colors.white,
  },
  blackCircle: {
    width: DIAMETER,
    height: DIAMETER,
    backgroundColor: Colors.black,
    borderRadius: DIAMETER / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleView: {
    flex: 3,
    marginLeft: 10,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  tierLabel: {
    fontFamily: Fonts.type.black,
  },
  percentText: {
    fontSize: Scaled.fontSize.h11,
    fontFamily: Fonts.type.medium,
  },
  middleBlurb: {
    fontFamily: Fonts.type.medium,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h11,
  },
  rightView: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  salesRemainingText: {
    fontFamily: Fonts.type.light,
    color: Colors.HMediumGray,
    fontSize: Scaled.fontSize.h11,
  },
});
