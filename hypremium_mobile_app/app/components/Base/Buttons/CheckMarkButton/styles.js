import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../themes/index';

export default StyleSheet.create({
  containerView: {
    width: '100%',
    flex: 1,
    maxHeight: Scaled.screen.width * 0.145,
    marginBottom: Scaled.screen.width * 0.05,
    borderRadius: 10,
    shadowColor: '#ddd',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    backgroundColor: 'white',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Scaled.screen.width * 0.04,
    flexDirection: 'row',
  },
  text: {
    fontFamily: Fonts.type.base,
    fontWeight: '500',
    fontSize: Scaled.fontSize.h8,
  },
  checkMarkHolder: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: Scaled.screen.width * 0.05,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMarkImage: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
  },
});
