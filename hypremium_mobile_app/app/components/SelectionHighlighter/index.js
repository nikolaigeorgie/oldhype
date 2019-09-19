import React from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import { Images, Scaled } from '../../themes';

const SelectionHighlighter = props => (
  <Animated.Image
    source={Images.halfCircle}
    style={{
      resizeMode: 'contain',
      height: Scaled.screen.width * 0.018,
      position: 'absolute',
      width: Scaled.screen.width * 0.03,
      top: props.headerUnderlineTop + 2,
      left: props.animatedUnderlineXValue,
      shadowColor: '#aaa',
      shadowOffset: { width: 1, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 5,
      elevation: 5,
      zIndex: 2,
    }}
  />
);

SelectionHighlighter.propTypes = {
  headerUnderlineTop: PropTypes.number.isRequired,
  animatedUnderlineXValue: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default SelectionHighlighter;
