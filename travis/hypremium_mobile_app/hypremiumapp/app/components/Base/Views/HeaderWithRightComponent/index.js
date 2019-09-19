import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class HeaderWithRightComponent extends PureComponent {
  renderRightComponent() {
    if (this.props.customRightComponent) {
      return this.props.customRightComponent;
    }

    return (
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={this.props.onPress}
        hitSlop={{ top: 20, bottom: 20, left: 30, right: 20 }}
      >
        <Text style={styles.buttonText}>Show All</Text>
      </TouchableOpacity>
    );
  }
  render() {
    return (
      <View style={styles.mainContainer}>
        <Text style={styles.text}>{this.props.text}</Text>
        {this.renderRightComponent()}
      </View>
    );
  }
}

HeaderWithRightComponent.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func,
  customRightComponent: PropTypes.node,
};

HeaderWithRightComponent.defaultProps = {
  customRightComponent: null,
  onPress: PropTypes.func,
};

export default HeaderWithRightComponent;
