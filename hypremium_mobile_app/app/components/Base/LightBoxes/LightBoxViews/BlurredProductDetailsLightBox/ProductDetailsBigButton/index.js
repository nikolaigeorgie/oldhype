import React, { Component } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import { Colors } from '../../../../../../themes';
import styles from './styles';
import SpinningCircleLoader from '../../../../../Lottie/SpinningCircleLoader';

class ProductDetailsBigButton extends Component {
  renderText() {
    if (this.props.loading) {
      return <SpinningCircleLoader />;
    }

    return (
      <Text
        style={[
          this.props.disabled ? styles.textDisabled : styles.text,
          { color: this.props.isDark ? Colors.white : Colors.HDarkGray },
        ]}
      >
        {this.props.title}
      </Text>
    );
  }

  render() {
    return (
      <TouchableOpacity
        style={[
          styles.buttonContainer,
          {
            backgroundColor: this.props.isDark
              ? Colors.black
              : Colors.SellButtonColor,
          },
        ]}
        onPress={this.props.onPress}
        disabled={this.props.disabled}
      >
        {this.renderText()}
      </TouchableOpacity>
    );
  }
}

ProductDetailsBigButton.propTypes = {
  title: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  onPress: PropTypes.func,
  isDark: PropTypes.bool,
  loading: PropTypes.bool,
};

ProductDetailsBigButton.defaultProps = {
  onPress: () => {},
  disabled: false,
  isDark: false,
  loading: false,
};

export default ProductDetailsBigButton;
