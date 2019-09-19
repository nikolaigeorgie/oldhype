import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
  },
  analyticsImagePlaceholder: {
    height: '80%',
    width: '80%',
    alignSelf: 'center',
    marginTop: 20,
  },
  comingSoonText: {
    fontFamily: Fonts.type.base,
    alignSelf: 'center',
    fontSize: 12,
  },
});
