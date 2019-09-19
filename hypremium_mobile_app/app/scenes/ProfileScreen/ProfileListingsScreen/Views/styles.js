import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Colors } from '../../../../themes';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  tabBarIcon: {
    height: 20,
    width: 20,
  },
  tabBar: {
    ...ApplicationStyles.mediumShadow,
    backgroundColor: 'white',
  },
  tabBarLabelText: {
    fontSize: Scaled.fontSize.h11,
    marginTop: -3,
    marginBottom: 3,
  },
  tabViewContainer: {
    width: '100%',
    height: '100%',
  },
  indicator: {
    backgroundColor: 'transparent',
    position: 'absolute',
    left: 0,
    bottom: -3,
    right: 0,
    height: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
