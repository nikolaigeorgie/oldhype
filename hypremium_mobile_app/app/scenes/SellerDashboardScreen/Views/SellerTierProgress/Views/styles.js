import { StyleSheet } from 'react-native';
import { Colors, Fonts, Scaled } from '../../../../../themes/index';

export default StyleSheet.create({
  mainContainer: {
    height: Scaled.screen.width / 3.2,
    padding: Scaled.screen.width / 28,
    width: '92%',
    alignSelf: 'center',
    backgroundColor: Colors.opacity.HDarkGray,
    borderRadius: 5,
  },
  firstHorizontalContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  // First horizontal container content
  blurbAndImage: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  containerBlurbText: {
    fontFamily: Fonts.type.medium,
    color: Colors.white,
    fontSize: Scaled.fontSize.h9,
    marginRight: 10,
  },
  tierImage: {
    width: 25,
    height: 25,
    tintColor: Colors.white,
  },
  infoButtonContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  infoImage: {
    width: 20,
    height: 20,
    tintColor: Colors.white,
  },
  // Middle container content
  progressBar: {
    flex: 1,
    justifyContent: 'center',
  },
  // Bottom container Content
  bottomBlurbs: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  pointText: {
    fontFamily: Fonts.type.medium,
    color: Colors.white,
    fontSize: Scaled.fontSize.h11,
  },
});
