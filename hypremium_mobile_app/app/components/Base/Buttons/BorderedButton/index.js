import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text, View } from 'react-native';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';
import { Colors } from '../../../../themes';

class BorderedButton extends Component {
  renderRightView() {
    if (!this.props.isLoading && this.props.rightView) {
      return this.props.rightView;
    }
    return <View />;
  }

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
        {this.renderRightView()}
        {this.props.isLoading && <SimpleLoaderSmall />}
      </TouchableOpacity>
    );
  }
}

BorderedButton.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func,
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
  rightView: PropTypes.element,
};

BorderedButton.defaultProps = {
  disabled: false,
  isLoading: false,
  selectedColor: Colors.black,
  rightView: null,
  onPress: () => {},
};

export default BorderedButton;
