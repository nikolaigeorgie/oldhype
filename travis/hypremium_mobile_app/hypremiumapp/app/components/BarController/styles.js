import { StyleSheet } from 'react-native';
import { Scaled, Fonts } from '../../themes';

export default StyleSheet.create({
  barController: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  buttonsContainer: {
    flex: 1,
    alignItems: 'center',
    zIndex: 1,
  },
  barButtonsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: Scaled.screen.width * 0.03,
    justifyContent: 'flex-end',
    height: Scaled.screen.width * 0.2,
  },
  animatedItemContainerView: {
    backgroundColor: 'white',
    alignSelf: 'center',
    width: Scaled.screen.width,
    position: 'absolute',
    top: 0,
    bottom: 0,
    height: Scaled.screen.height,
  },
  feedContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    flex: 1,
    height: Scaled.screen.height,
    width: Scaled.screen.width,
    overflow: 'hidden',
  },
  barButton: {
    alignSelf: 'center',
    position: 'absolute',
  },
  barItemText: {
    color: 'white',
    fontFamily: Fonts.type.base,
    fontWeight: '500',
    fontSize: 12.5,
  },
});
