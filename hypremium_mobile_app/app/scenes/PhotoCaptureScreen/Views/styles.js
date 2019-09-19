import { StyleSheet } from 'react-native';
import { Colors, Scaled } from '../../../themes/index';
import Fonts from '../../../themes/Fonts';

export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: 'black',
  },
  loaderContainer: {
    width: Scaled.screen.width * 0.3,
    height: Scaled.screen.width * 0.3,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topContainer: {
    width: Scaled.screen.width,
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'flex-end',
    flex: 1,
    paddingBottom: Scaled.screen.width * 0.01,
    justifyContent: 'space-between',
  },
  headerContainer: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContainer: {
    flex: 1.5,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  preview: {
    flex: 4,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  headerTitle: {
    color: Colors.white,
    fontFamily: Fonts.type.heavy,
    fontSize: Scaled.fontSize.h8,
  },
  headerSubtitle: {
    color: Colors.white,
    textAlign: 'center',
    fontFamily: Fonts.type.light,
    fontSize: Scaled.fontSize.h10,
  },
  topIconImage: {
    height: Scaled.screen.width * 0.05,
    width: Scaled.screen.width * 0.05,
    tintColor: 'white',
    resizeMode: 'contain',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    height: '100%',
    alignItems: 'center',
  },
  captureButton: {
    width: Scaled.screen.width * 0.5,
    height: Scaled.screen.width * 0.5,
    alignSelf: 'center',
  },
});
