import React, { Component } from 'react';
import { TouchableOpacity, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images, Colors } from '../../../../../themes/index';

import styles from './styles';

class SearchBarIcon extends Component {
  imageToggle() {
    return this.props.showCloseButton ? Images.closeIcon : Images.searchIcon;
  }

  renderImageStyle() {
    return this.props.showCloseButton ? styles.closeButton : styles.searchIcon;
  }

  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onIconPress}
        style={styles.searchIconContainer}
      >
        <Image
          source={this.imageToggle()}
          style={[this.renderImageStyle(), { tintColor: this.props.tintColor }]}
        />
      </TouchableOpacity>
    );
  }
}

SearchBarIcon.propTypes = {
  showCloseButton: PropTypes.bool,
  onIconPress: PropTypes.func.isRequired,
  tintColor: PropTypes.string,
};

SearchBarIcon.defaultProps = {
  showCloseButton: false,
  tintColor: Colors.HMediumGray,
};

export default SearchBarIcon;
