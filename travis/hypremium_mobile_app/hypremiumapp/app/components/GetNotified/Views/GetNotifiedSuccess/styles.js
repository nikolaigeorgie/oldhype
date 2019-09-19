import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    top: 0,
    left: 0,
    zIndex: 0,
  },
  animation: {
    height: Scaled.screen.width * 0.1,
    width: Scaled.screen.width * 0.1,
    marginTop: '5%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  headerContainer: {
    backgroundColor: '#F8F8F8',
    flex: 4,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  descriptionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  headerTitle: {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: Scaled.fontSize.h9,
    fontFamily: 'System',
    color: 'black',
    letterSpacing: -0.1,
  },
  headerSubtitle: {
    textAlign: 'center',
    width: '90%',
    fontFamily: 'System',
    fontWeight: 'normal',
    fontSize: Scaled.fontSize.h10,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
  button: {
    borderTopWidth: 0.7,
    borderTopColor: '#9B9B9B',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    textAlign: 'center',
    fontFamily: 'System',
    fontSize: Scaled.fontSize.h9,
    color: '#4A4A4A',
  },
});
