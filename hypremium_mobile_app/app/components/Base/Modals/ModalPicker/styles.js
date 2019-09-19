import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.white,
  },
  closeButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopColor: '#e2e2e2',
    backgroundColor: '#F8F8F8',
    borderTopWidth: 0,
    borderBottomColor: '#e2e2e2',
    borderBottomWidth: 0,
    height: Scaled.screen.width * 0.055,
  },
  closeButton: {
    paddingRight: Scaled.screen.width * 0.02,
    marginRight: '5%',
    bottom: Scaled.screen.width * 0.02,
  },
  closeButtonText: {
    color: '#4A4A4A',
    fontFamily: Fonts.type.medium,
  },
});
