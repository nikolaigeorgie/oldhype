import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../themes/index';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  header: {
    textAlign: 'left',
    width: '100%',
    marginVertical: 25,
    paddingLeft: 1.5,
    color: Colors.white,
    fontFamily: Fonts.type.heavy,
    fontSize: 22,
  },
  priceContainer: {
    width: '87%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
