import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginBottom: 10,
    marginHorizontal: 20,
    justifyContent: 'center',
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts.type.base,
    fontSize: 18,
    fontWeight: '700',
  },
});
