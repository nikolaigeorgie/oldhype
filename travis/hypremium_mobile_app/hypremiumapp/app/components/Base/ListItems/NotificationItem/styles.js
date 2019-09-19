import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  ...ApplicationStyles.screen,
  text: {
    color: Colors.white,
    fontFamily: Fonts.type.black,
    fontSize: 16,
  },
  mainContainer: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginBottom: 10,
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    ...ApplicationStyles.lightShadow,
  },
  switch: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }],
  },
});
