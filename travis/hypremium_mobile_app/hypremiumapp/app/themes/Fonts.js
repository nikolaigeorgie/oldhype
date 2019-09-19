const type = {
  book: 'Avenir-Book',
  light: 'Avenir-Light',
  medium: 'Avenir-Medium',
  roman: 'Avenir-Roman',
  bookOblique: 'Avenir-BookOblique',
  lightOblique: 'Avenir-LightOblique',
  oblique: 'Avenir-Oblique',
  black: 'Avenir-Black',
  heavy: 'Avenir-Heavy',
  blackOblique: 'Avenir-BlackOblique',
  heavyOblique: 'Avenir-HeavyOblique',
  bold: 'Avenir-Black',
  base: 'Avenir',
  emphasis: 'HelveticaNeue-Italic',
  helvetica: 'Helvetica',
  helveticaBold: 'Helvetica-Bold',
  creditCardFont: 'Kredit-Front',
  system: 'System',
};

const size = {
  h1: 38,
  h2: 34,
  h3: 30,
  h4: 26,
  h5: 20,
  h6: 19,
  input: 18,
  regular: 16,
  medium: 14,
  small: 12,
  tiny: 8.5,
};

const style = {
  h1: {
    fontFamily: type.base,
    fontSize: size.h1,
  },
  h2: {
    fontWeight: 'bold',
    fontSize: size.h2,
  },
  h3: {
    fontFamily: type.emphasis,
    fontSize: size.h3,
  },
  h4: {
    fontFamily: type.base,
    fontSize: size.h4,
  },
  h5: {
    fontFamily: type.base,
    fontSize: size.h5,
  },
  h6: {
    fontFamily: type.emphasis,
    fontSize: size.h6,
  },
  normal: {
    fontFamily: type.base,
    fontSize: size.regular,
  },
  description: {
    fontFamily: type.base,
    fontSize: size.medium,
  },
  navBarTitle: {
    fontFamily: type.helvetica,
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: -0.5,
    shadowOffset: {
      width: 0,
      height: 0.1,
    },
    shadowRadius: 1.0,
    shadowOpacity: 0.1,
  },
  generalHeader: {
    fontFamily: type.medium,
    fontSize: 22,
    paddingLeft: 20,
  },
};

export default {
  type,
  size,
  style,
};
