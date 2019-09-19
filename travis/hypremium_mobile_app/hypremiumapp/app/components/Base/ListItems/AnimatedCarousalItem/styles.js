import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

const styles = StyleSheet.create({
  carousalItemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  carousalItem: {
    width: '87%',
    height: '100%',
    backgroundColor: 'white',
    justifyContent: 'center',
    borderRadius: 12,
    shadowOffset: {
      width: 0.5,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
  },
  carousalText: {
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.type.heavy,
    fontSize: 23,
  },
});

export default styles;
