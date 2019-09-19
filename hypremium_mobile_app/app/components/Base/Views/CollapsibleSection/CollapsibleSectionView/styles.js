import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../themes';

const headerHeight = Scaled.screen.width / 6.5;

export default StyleSheet.create({
  scrollViewContainer: {
    flex: 1,
  },
  headerContainer: {
    height: headerHeight,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: '5%',
  },
  dropDownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    top: '4%',
    width: Scaled.screen.width * 0.8,
  },
  allButtonContainer: {
    justifyContent: 'center',
  },
  headerLabel: {
    textAlign: 'center',
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h9,
  },
  separator: {
    width: '90%',
    height: 1,
    alignSelf: 'center',
    backgroundColor: Colors.HLightestGray,
  },
  downArrow: {
    height: 6,
    width: 10,
    alignSelf: 'center',
    marginLeft: '10%',
  },
  allText: {
    fontFamily: Fonts.type.medium,
    color: Colors.HDarkGray,
    fontSize: Scaled.fontSize.h11,
    top: '4%',
  },
});
