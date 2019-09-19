import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import {
  TouchableOpacity,
  Text,
  Animated,
  InputAccessoryView,
} from 'react-native';
import styles from './styles';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';

class InputAccessoryButtonView extends PureComponent {
  constructor(props) {
    super(props);
    this.renderTextOrLoader = this.renderTextOrLoader.bind(this);
  }

  renderTextOrLoader() {
    if (this.props.isLoading) {
      return <SpinningCircleLoader isDark={false} />;
    }

    return <Text style={styles.text}>{this.props.text}</Text>;
  }

  render() {
    return (
      <InputAccessoryView nativeID={this.props.nativeID}>
        <Animated.View
          style={[styles.mainContainer, { height: this.props.height }]}
        >
          <TouchableOpacity
            onPress={this.props.onPress}
            disabled={this.props.disabled}
            style={styles.innerButton}
          >
            {this.renderTextOrLoader()}
          </TouchableOpacity>
        </Animated.View>
      </InputAccessoryView>
    );
  }
}

InputAccessoryButtonView.propTypes = {
  nativeID: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  height: PropTypes.shape({
    _value: PropTypes.number,
  }).isRequired,
  text: PropTypes.string.isRequired,
  disabled: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default InputAccessoryButtonView;
