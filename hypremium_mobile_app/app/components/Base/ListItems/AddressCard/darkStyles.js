import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, Fonts, Scaled } from '../../../../themes';

export default StyleSheet.create({
  addressEntry: {
    height: Scaled.screen.width * 0.35,
    width: Scaled.screen.width * 0.87,
    alignSelf: 'center',
    borderColor: Colors.darkGray,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: Scaled.screen.width * 0.05,
    ...ApplicationStyles.lightShadow,
    flexDirection: 'row',
    marginTop: Scaled.screen.width * 0.01,
    paddingVertical: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.045,
  },
  deleteImage: {
    width: Scaled.screen.width * 0.07,
    height: Scaled.screen.width * 0.07,
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    marginLeft: Scaled.screen.width / 10,
  },
  addressContainer: {
    flex: 1,
  },
  addressHeader: {
    flex: 1,
    fontFamily: Fonts.type.bold,
    fontSize: Scaled.fontSize.h8,
    paddingBottom: Scaled.screen.width * 0.01,
    color: Colors.white,
  },
  addressText: {
    flex: 1,
    color: Colors.white,
    fontFamily: Fonts.type.medium,
    fontSize: Scaled.fontSize.h9,
  },
  buttonIcon: {
    tintColor: Colors.white,
    height: Scaled.screen.width * 0.007,
    width: Scaled.screen.width * 0.007,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  contentContainer: {
    flex: 4,
  },
});
