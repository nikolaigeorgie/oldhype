import { ApplicationStyles, Colors } from '../../themes';
import { StyleSheet } from 'react-native';

const circleSize = 20;
const circleBorder = circleSize / 2;
const textLineHeight = circleSize;

export default (styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -5,
    right: -23,
    width: circleSize,
    height: circleSize,
    borderRadius: circleBorder,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 10,
    lineHeight: textLineHeight,
    textAlign: 'center',
  },
}));
