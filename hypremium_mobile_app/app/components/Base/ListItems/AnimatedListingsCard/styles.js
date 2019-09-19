import { StyleSheet } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import { Colors, Scaled, Fonts } from '../../../../themes';

const cardHeight = Scaled.screen.width * 0.82;

export default StyleSheet.create({
  containerView: {
    width: Scaled.screen.width * 0.8,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ccc',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowRadius: 7,
    shadowOpacity: 0.8,
    height: ifIphoneX(Scaled.screen.height * 0.35) || cardHeight,
    marginBottom: Scaled.screen.width * 0.04,
    marginTop: Scaled.screen.width * 0.03,
    padding: Scaled.screen.width * 0.04,
    borderRadius: 10,
    backgroundColor: 'white',
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    fontFamily: Fonts.type.black,
    textAlign: 'center',
    fontSize: Scaled.fontSize.h11,
  },
  imageStyle: {
    height: '80%',
    width: '100%',
  },
  // Grid View
  gridViewContainer: {
    width: Scaled.screen.width * 0.43,
    height: Scaled.screen.width * 0.59,
    borderRadius: Scaled.screen.width * 0.01,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.HMediumGray,
  },
});
