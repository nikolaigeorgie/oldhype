import { Dimensions } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const NORMALIZED_FONTS = SCREEN_WIDTH * 0.024;
const NAVBAR_HEIGHT = Dimensions.get('window').height * 0.2;

const Scaled = {
  navBarOffset: ifIphoneX(SCREEN_WIDTH / 7) || SCREEN_WIDTH / 10,
  screen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  fontSize: {
    h1: NORMALIZED_FONTS * 7.6, // SCALED
    // h1: 68, // IPHONE X

    h2: NORMALIZED_FONTS * 5.1, // SCALED
    // h2: 46, // IPHONE X

    h3: NORMALIZED_FONTS * 3.8, // SCALED
    // h3: 34, // IPHONE X

    h4: NORMALIZED_FONTS * 3.33, // SCALED
    // h4: 30, // IPHONE X

    h5: NORMALIZED_FONTS * 2.67, // SCALED
    // h5: 24, // IPHONE X

    h6: NORMALIZED_FONTS * 2.45, // SCALED
    // h6: 22, // IPHONE X

    h7: NORMALIZED_FONTS * 2.22, // SCALED
    // h7: 20, // IPHONE X

    h8: NORMALIZED_FONTS * 2, // SCALED
    // h8: 18, // IPHONE X

    h9: NORMALIZED_FONTS * 1.77, // SCALED
    // h9: 16, // IPHONE X

    h10: NORMALIZED_FONTS * 1.55, // SCALED
    // h10: 14, // IPHONE X,

    h11: NORMALIZED_FONTS * 1.34, // SCALED
    // h11: 12,

    h12: NORMALIZED_FONTS * 1.1, // SCALED
    // h12: 10,

    h13: NORMALIZED_FONTS,
    // h13: 8
  },
  settingsNavBarHeight: {
    height: NAVBAR_HEIGHT,
  },
  isIphoneSE: SCREEN_WIDTH === 320,
};

export default Scaled;
