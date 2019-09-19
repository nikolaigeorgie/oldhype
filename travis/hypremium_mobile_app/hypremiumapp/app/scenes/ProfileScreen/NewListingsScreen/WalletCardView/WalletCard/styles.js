import { StyleSheet } from 'react-native';
import { Fonts, Scaled } from '../../../../../themes';

export default StyleSheet.create({
  tabView: {
    borderRadius: Scaled.screen.width * 0.05,
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 1,
    marginBottom: -Scaled.screen.width * 0.1,
    backgroundColor: 'white',
    zIndex: 3,
  },
  wrapper: {
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
  },
  fadeView: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 2,
    height: Scaled.screen.width * 0.2,
    backgroundColor: 'white',
    marginHorizontal: '4%',
  },
  header: {
    padding: Scaled.screen.width * 0.05,
    marginLeft: -Scaled.screen.width * 0.01,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 4,
  },
  contentContainer: { width: '100%', zIndex: 5 },
  headerTitleContainer: { flex: 10, justifyContent: 'center' },
  headerCount: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h5,
    color: 'black',
    zIndex: 4,
  },
  headerTitle: {
    fontFamily: Fonts.type.black,
    fontSize: Scaled.fontSize.h5,
    color: 'black',
    zIndex: 4,
  },
  headerStatusCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  itemsContainer: {
    flex: 1,
  },
  loaderContainer: {
    width: 70,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  headerContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
