import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image } from 'react-native';
import styles from './styles';
import { Images } from '../../../../themes/index';

class SwapViewButton extends Component {
  renderGridButton() {
    return (
      <TouchableOpacity
        hitSlop={{
          top: 10,
          bottom: 10,
          left: 10,
          right: 10,
        }}
        onPress={this.props.onPress}
        style={styles.gridIconContainer}
      >
        <Image
          resizeMode="contain"
          style={styles.gridIcon}
          source={
            this.props.isGridView ? Images.gridSingle : Images.gridCascade
          }
        />
      </TouchableOpacity>
    );
  }

  render() {
    return this.renderGridButton();
  }
}

SwapViewButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  isGridView: PropTypes.bool.isRequired,
};

export default SwapViewButton;
