import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { Scaled } from '../../../../../themes';

class OvalButtonView extends PureComponent {
  renderColor() {
    return this.props.disabled ? 'rgba(0, 0, 0, 0.2)' : this.props.color;
  }

  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        disabled={this.props.disabled}
        style={[styles.button, { backgroundColor: this.props.backgroundColor }]}
        hitSlop={{ top: 10, bottom: 10, left: 20, right: 20 }}
      >
        {this.props.image && (
          <Image
            source={
              this.props.imageUrl ? { uri: this.props.image } : this.props.image
            }
            style={[styles.image, { tintColor: this.renderColor() }]}
          />
        )}
        <Text
          style={[
            styles.text,
            {
              fontSize: this.props.fontSize,
              fontFamily: this.props.fontFamily,
              color: this.renderColor(),
            },
          ]}
        >
          {this.props.text}
        </Text>
      </TouchableOpacity>
    );
  }
}

OvalButtonView.propTypes = {
  onPress: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  fontFamily: PropTypes.string.isRequired,
  image: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  backgroundColor: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  fontSize: PropTypes.number.isRequired,
  imageUrl: PropTypes.bool,
};

OvalButtonView.defaultProps = {
  disabled: false,
  image: null,
  imageUrl: false,
};

export default OvalButtonView;
