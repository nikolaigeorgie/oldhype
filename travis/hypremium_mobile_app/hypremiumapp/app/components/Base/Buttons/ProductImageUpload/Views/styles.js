import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import Scaled from '../../../../../themes/Scaled';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  imageContainer: {
    height: Scaled.screen.width * 0.55,
    width: Scaled.screen.width * 0.55,
    marginBottom: Scaled.screen.width * 0.06,
    marginTop:
      ifIphoneX(Scaled.screen.width * 0.5) || Scaled.screen.width * 0.4,
    backgroundColor: 'white',
    borderRadius: 15,
    alignSelf: 'center',
    alignItems: 'center',
    ...ApplicationStyles.barShadow,
    justifyContent: 'center',
  },
  loaderContainer: {
    width: '50%',
    height: '100%',
  },
  image: {
    resizeMode: 'contain',
    height: Scaled.screen.width * 0.4,
    width: Scaled.screen.width * 0.4,
  },
  defaultImage: {
    resizeMode: 'contain',
    height: Scaled.screen.width * 0.17,
    width: Scaled.screen.width * 0.17,
  },
});
