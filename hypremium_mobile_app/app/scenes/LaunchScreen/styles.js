import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Colors, Fonts } from '../../themes';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.charcoal },
  animatedContainer: { opacity: 0, flex: 1 },
  buttonAndBrowseContainer: { flex: 2 },
  buttonsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    width: '80%',
  },
  browseContainer: {
    marginBottom: ifIphoneX(30) || 20,
    flexDirection: 'row',
    alignSelf: 'center',
    width: 100,
    marginTop: ifIphoneX(20) || 20,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  browseText: {
    fontSize: 13,
    fontFamily: Fonts.type.medium,
    color: Colors.white,
    paddingHorizontal: 5,
  },
  videoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.charcoal,
    position: 'absolute',
    height: '100%',
    width: '100%',
  },
  video: {
    position: 'absolute',
    flex: 1,
    height: '100%',
    width: '100%',
    backgroundColor: Colors.charcoal,
  },
  browseRightIcon: {
    height: 10,
    width: 12,
    tintColor: Colors.white,
  },
  browseView: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    width: '70%',
  },
  divider: { flex: 8 },
});
