import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import OvalButtonView from './OvalButtonView';
import { Colors, Fonts, Scaled } from '../../../../themes';

class OvalButton extends PureComponent {
  render() {
    const { selected } = this.props;

    return (
      <OvalButtonView
        onPress={this.props.onPress}
        text={this.props.text}
        image={this.props.image}
        disabled={this.props.disabled}
        color={selected ? 'white' : 'black'}
        fontFamily={Fonts.type.heavy}
        fontSize={this.props.fontSize}
        backgroundColor={
          selected ? Colors.HDarkGray : this.props.backgroundColor
        }
        header={this.props.header}
        width={this.props.width}
        isLoading={this.props.isLoading}
      />
    );
  }
}

OvalButton.propTypes = {
  onPress: PropTypes.func,
  text: PropTypes.string.isRequired,
  image: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  selected: PropTypes.bool,
  disabled: PropTypes.bool,
  header: PropTypes.string,
  backgroundColor: PropTypes.string,
  width: PropTypes.number,
  fontSize: PropTypes.number,
  isLoading: PropTypes.bool,
};

OvalButton.defaultProps = {
  onPress: () => {},
  disabled: false,
  image: null,
  selected: true,
  backgroundColor: 'transparent',
  header: '',
  width: Scaled.screen.height * 0.13,
  fontSize: Scaled.fontSize.h12,
  isLoading: false,
};

export default OvalButton;
