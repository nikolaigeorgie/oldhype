import Fonts from './Fonts';
import Colors from './Colors';
import Scaled from './Scaled';

// This file is for a reusable grouping of Theme items.
// Similar to an XML fragment layout in Android

const ApplicationStyles = {
  screen: {
    mainContainer: {
      flex: 1,
      backgroundColor: Colors.transparent,
    },
    fullScreenLoader: {
      height: Scaled.screen.height,
      width: Scaled.screen.width * 0.2,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
    },
    backgroundImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
    },
    titleText: {
      ...Fonts.style.h2,
      fontSize: 14,
      color: Colors.text,
    },
  },
  darkLabel: {
    fontFamily: Fonts.type.bold,
    color: Colors.white,
  },
  onBoardingLogo: {
    fontFamily: Fonts.type.helvetica,
    fontSize: Scaled.fontSize.h6,
    fontWeight: 'bold',
    letterSpacing: -0.47,
  },
  ovalShadow: {
    shadowOffset: {
      width: -1,
      height: 1,
    },
    shadowRadius: 2.0,
    shadowOpacity: 0.1,
  },
  barShadow: {
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.4,
  },
  navigationBarShadow: {
    shadowOffset: {
      height: 3,
    },
    backgroundColor: Colors.white,
    shadowRadius: 1.0,
    shadowOpacity: 0.13,
  },
  topBorderShadow: {
    shadowOffset: {
      height: -3,
    },
    shadowRadius: 1.0,
    shadowOpacity: 0.13,
  },
  baseShadow: {
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
  },
  baseBottomShadow: {
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.2,
  },
  baseBottomShadowHeavy: {
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4.0,
    shadowOpacity: 0.8,
  },
  baseTopShadow: {
    shadowOffset: {
      width: 0,
      height: -2.1,
    },
    shadowColor: '#cecece',
    shadowRadius: 1.0,
    shadowOpacity: 0.2,
  },
  baseTopShadowBlack: {
    shadowOffset: {
      width: 0,
      height: -2.1,
    },
    shadowColor: '#000',
    shadowRadius: 2.0,
    shadowOpacity: 0.2,
  },
  mediumShadow: {
    shadowColor: '#aaa',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 1,
  },
  // NEW SHADOWS
  lightButtonShadow: {
    shadowColor: '#ccc',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 0.6,
  },
  listingsShadow: {
    shadowColor: '#ccc',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    shadowOpacity: 1,
  },
  mediumShadowBlack: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowRadius: 5,
    shadowOpacity: 1,
  },
  lightShadow: {
    shadowColor: '#2E2E2E',
    shadowOffset: { height: 0, width: -2 },
    shadowOpacity: 1,
    shadowRadius: 7,
  },
  lightWhiteShadow: {
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  bottomLightShadow: {
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowRadius: 5.0,
    shadowOpacity: 0.4,
    shadowColor: Colors.black,
  },
};

export default ApplicationStyles;
