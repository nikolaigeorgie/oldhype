import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

export default StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 1,
    backgroundColor: '#F8F8F8',
  },
  headerContainer: {
    backgroundColor: '#F8F8F8',
    flex: 2.3,
    alignItems: 'center',
    justifyContent: 'center',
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
    marginTop: '3%',
    top: '3%',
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
  buttonText: {
    textAlign: 'center',
    fontFamily: 'System',
    fontWeight: 'bold',
    color: '#4A4A4A',
    fontSize: Scaled.fontSize.h9,
  },
  cancelText: {
    textAlign: 'center',
    fontFamily: 'System',
    fontSize: Scaled.fontSize.h9,
    color: '#4A4A4A',
  },
});
