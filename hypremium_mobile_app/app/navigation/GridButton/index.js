import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image } from 'react-native';
import { Images } from '../../themes';
import styles from './styles';

class GridButton extends Component {
  renderGridButton() {
    return (
      <TouchableOpacity
        hitSlop={{
          top: 10,
          bottom: 10,
          left: 10,
          right: 10,
        }}
        onPress={this.props.toggleGridView}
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

GridButton.propTypes = {
  toggleGridView: PropTypes.func.isRequired,
  isGridView: PropTypes.bool.isRequired,
};

export default GridButton;
