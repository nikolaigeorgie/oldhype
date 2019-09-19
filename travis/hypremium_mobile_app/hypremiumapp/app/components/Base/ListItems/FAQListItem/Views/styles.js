import { StyleSheet } from 'react-native';
import { Colors, Scaled, Fonts } from '../../../../../themes/index';
import ApplicationStyles from '../../../../../themes/ApplicationStyles';

export default StyleSheet.create({
  mainContainer: {
    marginVertical: 10,
    marginHorizontal: 20,
    paddingHorizontal: 20,
    flexDirection: 'column',
    backgroundColor: '#fff',
    borderRadius: 15,
    ...ApplicationStyles.lightWhiteShadow,
  },
  faqCard: {
    // marginVertical: 10,
    // marginHorizontal: 20,
    // paddingHorizontal: 20,
    // flexDirection: 'column',
    // backgroundColor: 'rgba(225, 2225, 225, 0.2)',
    // borderWidth: 1,
    // borderRadius: 10,
    // shadowColor: 'white',
    // shadowOffset: { height: 4 },
    // shadowOpacity: 0.5,
    flex: 1,
  },
  questionContainer: {
    height: 60,
    width: '100%',
    justifyContent: 'center',
  },
  question: {
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    fontWeight: 'bold',
    marginRight: 20,
    zIndex: 1,
  },
  answer: {
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.base,
    fontSize: Scaled.fontSize.h11,
    fontWeight: 'bold',
    marginTop: 0,
    zIndex: 0,
  },
  closeImage: {
    height: 12,
    width: 12,
    position: 'absolute',
    top: 25,
    right: 25,
  },
});
