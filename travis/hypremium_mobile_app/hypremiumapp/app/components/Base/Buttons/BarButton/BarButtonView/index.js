import React, { PureComponent } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class BarButtonView extends PureComponent {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    this.props.onPress(this.props.text);
  }

  render() {
    return (
      <TouchableOpacity
        onPress={this.onPress}
        style={styles.barButton}
        hitSlop={{ top: 10, bottom: 10, left: 20, right: 20 }}
      >
        <Text
          style={[
            styles.barItemText,
            {
              fontWeight: this.props.fontWeight,
              color: this.props.color,
            },
          ]}
        >
          {this.props.text}
        </Text>
      </TouchableOpacity>
    );
  }
}

BarButtonView.propTypes = {
  onPress: PropTypes.func.isRequired,
  text: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  fontWeight: PropTypes.string,
};

BarButtonView.defaultProps = {
  fontWeight: '300',
};

export default BarButtonView;
