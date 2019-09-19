import React from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import { Scaled } from '../../themes';

const SelectionHighlighter = props => (
  <Animated.View
    style={{
      height: Scaled.screen.width * 0.016,
      borderTopRightRadius: (Scaled.screen.width * 0.025) / 2,
      borderTopLeftRadius: (Scaled.screen.width * 0.025) / 2,
      backgroundColor: 'rgba(26,26,26, 1)',
      position: 'absolute',
      width: Scaled.screen.width * 0.026,
      top: props.headerUnderlineTop + 2,
      left: props.animatedUnderlineXValue,
      shadowColor: '#aaa',
      shadowOffset: { width: 1, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 5,
      elevation: 5,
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
