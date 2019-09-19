import { StyleSheet } from 'react-native';
import { ApplicationStyles } from '../../../themes/index';
import Scaled from '../../../themes/Scaled';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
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
    fontSize: Scaled.fontSize.h8,
    marginTop: -3,
    marginBottom: 3,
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
