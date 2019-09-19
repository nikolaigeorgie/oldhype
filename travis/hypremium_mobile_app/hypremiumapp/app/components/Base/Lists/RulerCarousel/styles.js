import { StyleSheet } from 'react-native';
import { Scaled } from '../../../../themes';

const sliderWidth = Scaled.screen.width / 1.2;

export default StyleSheet.create({
  scrollView: { width: sliderWidth, height: 50 },
  carouselWrapper: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
  },
});
