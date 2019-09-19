import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import OvalButtonView from './OvalButtonView';
import { Colors, Fonts, Scaled } from '../../../../themes';

class OvalButton extends PureComponent {
  render() {
    const { selected } = this.props;
    const { fontSize } = Scaled;

    return (
      <OvalButtonView
        onPress={this.props.onPress}
        text={this.props.text}
        image={this.props.image}
        disabled={this.props.disabled}
        color={selected ? 'white' : 'black'}
        fontFamily={Fonts.type.heavy}
        fontSize={fontSize.h11}
        backgroundColor={selected ? Colors.HDarkGray : 'transparent'}
      />
    );
  }
}

OvalButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  image: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  selected: PropTypes.bool,
  disabled: PropTypes.bool,
  fontSize: PropTypes.number,
};

OvalButton.defaultProps = {
  disabled: false,
  image: null,
  selected: true,
  fontSize: Scaled.fontSize.h8,
};

export default OvalButton;
