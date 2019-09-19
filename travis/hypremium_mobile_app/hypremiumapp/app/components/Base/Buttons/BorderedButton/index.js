import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text } from 'react-native';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';
import { Colors } from '../../../../themes';

class BorderedButton extends Component {
  render() {
    return (
      <TouchableOpacity
        style={[
          this.props.buttonStyle,
          {
            borderColor: this.props.disabled
              ? Colors.softGray
              : this.props.selectedColor,
          },
        ]}
        onPress={this.props.onPress}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        disabled={this.props.disabled}
      >
        <Text
          style={[
            this.props.textStyle,
            {
              opacity: !this.props.isLoading ? 1 : 0,
              color: this.props.disabled
                ? Colors.softGray
                : this.props.selectedColor,
            },
          ]}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          numberOfLines={1}
        >
          {this.props.title}
        </Text>
        {this.props.isLoading && <SimpleLoaderSmall />}
      </TouchableOpacity>
    );
  }
}

BorderedButton.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  buttonStyle: PropTypes.oneOfType([
    PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    ),
    PropTypes.arrayOf(
      PropTypes.objectOf(
        PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      ),
    ),
  ]).isRequired,

  textStyle: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ).isRequired,
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  selectedColor: PropTypes.string,
};

BorderedButton.defaultProps = {
  disabled: false,
  isLoading: false,
  selectedColor: Colors.black,
};

export default BorderedButton;
