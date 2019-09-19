import { StyleSheet } from 'react-native';
import { Scaled, Fonts, Colors } from '../../../../themes';

export default StyleSheet.create({
  container: {
    paddingHorizontal: Scaled.screen.width * 0.06,
    width: Scaled.screen.width,
    justifyContent: 'center',
    height: Scaled.screen.height * 0.05,
  },
  animatedWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: Scaled.screen.height * 0.032,
    marginTop: Scaled.screen.width * 0.05,
  },
  searchBarContainer: {
    flex: 0.9,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 5,
    backgroundColor: 'whitesmoke',
  },
  cancelText: {
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h12,
    color: Colors.HMediumGray,
  },
  textInput: {
    flex: 1,
    height: '100%',
  },
  animatedButtonWrapper: {
    position: 'absolute',
    width: Scaled.screen.width * 0.15,
    height: Scaled.screen.height * 0.05,
    right: -Scaled.screen.width * 0.04,
  },
  buttonStyles: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  xIcon: {
    width: 15,
    height: 15,
    marginRight: 5,
    tintColor: Colors.HMediumGray,
  },
});
