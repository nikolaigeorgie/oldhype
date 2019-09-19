import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import Scaled from '../../../../../themes/Scaled';

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    height: Scaled.screen.height,
    width: Scaled.screen.width,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    backgroundColor: 'white',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  xIcon: {
    width: 20,
    height: 20,
    marginRight: 20,
    marginTop: 20,
    tintColor: '#000',
  },
  bottomPadding: {
    backgroundColor: 'rgba(247,247,247,1)',
    ...ifIphoneX(
      {
        height: 20,
      },
      {
        height: 0,
      },
    ),
  },
});

export default styles;
