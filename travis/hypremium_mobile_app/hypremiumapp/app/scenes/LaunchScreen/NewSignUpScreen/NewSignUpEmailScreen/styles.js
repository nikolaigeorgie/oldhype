import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  wrapper: { flex: 1 },
  containerView: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: Scaled.screen.height * 0.045,
  },
  addImageContainer: {
    flex: 2.5,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  touchableCircle: {
    width: '25%',
    height: Scaled.screen.height * 0.056,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Scaled.screen.height * 0.024,
    marginTop: Scaled.screen.height * 0.063,
  },
  circleView: {
    height: Scaled.screen.height * 0.1,
    width: Scaled.screen.height * 0.1,
    borderRadius: Scaled.screen.height * 0.063,
    shadowColor: Colors.HLighterGray,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    backgroundColor: Colors.white,
    elevation: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusImage: {
    height: Scaled.screen.height * 0.024,
    width: Scaled.screen.height * 0.024,
    tintColor: Colors.HLighterGray,
  },
  userImage: {
    width: Scaled.screen.height * 0.1,
    height: Scaled.screen.height * 0.1,
  },
  imageTextBlurb: {
    color: Colors.HLighterGray,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    marginTop: Scaled.screen.height * 0.018,
  },
  textFieldsContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: Scaled.screen.height * 0.035,
    paddingTop: Scaled.screen.height * 0.027,
    paddingBottom: Scaled.screen.height * 0.063,
  },
  headerText: {
    color: Colors.HLighterGray,
    left: 0,
    position: 'absolute',
  },
  avatarContainer: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 41,
  },
  whiteButtonContainer: { marginTop: Scaled.screen.height * 0.024 },
});
