import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  doneButton: {
    height: 33,
    width: 100,
    marginRight: 20,
  },
  doneButtonText: {
    fontFamily: Fonts.type.base,
    fontSize: 10,
    color: 'rgba(0,0,0, 1)',
    fontWeight: '500',
    textAlign: 'center',
    alignSelf: 'center',
    paddingTop: 5,
  },
  doneButtonContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightArrowIcon: {
    height: 7,
    marginTop: 3,
    width: 20,
    tintColor: 'rgba(0,0,0, 1)',
  },
});
