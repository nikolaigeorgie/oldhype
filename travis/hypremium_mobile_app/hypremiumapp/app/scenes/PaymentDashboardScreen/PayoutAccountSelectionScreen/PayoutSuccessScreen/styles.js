import { StyleSheet } from 'react-native';
import { Fonts } from '../../../../themes';

export default StyleSheet.create({
  containerView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Text and Check
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  check: {
    height: 75,
    width: 75,
  },
  successHeader: {
    fontSize: 30,
    fontFamily: Fonts.type.black,
    fontWeight: '900',
  },
  amountApprovalContainer: {
    marginVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  amountApproval: {
    fontSize: 18,
    fontFamily: Fonts.type.black,
    fontWeight: '400',
  },
  footer: {
    fontSize: 15,
    fontFamily: Fonts.type.black,
    fontWeight: '200',
  },
  // Button
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 55,
  },
  paddingBottomView: {
    flex: 0.7,
  },
});
