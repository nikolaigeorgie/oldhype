import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    maxHeight: 100,
    height: 50,
    marginBottom: 20,
  },
  itemsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h8,
    color: Colors.HMediumGray,
    marginLeft: Scaled.screen.width * 0.02,
  },
  image: {
    tintColor: Colors.HMediumGray,
    height: Scaled.screen.width * 0.06,
    width: Scaled.screen.width * 0.06,
    marginRight: Scaled.screen.width * 0.02,
  },
  line: {
    height: 1,
    backgroundColor: '#f1f1f1',
    width: '100%',
  },
});
