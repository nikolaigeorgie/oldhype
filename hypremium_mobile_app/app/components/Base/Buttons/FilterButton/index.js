import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image } from 'react-native';
import { Images } from '../../../../themes/index';
import styles from './styles';

class FilterButton extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        hitSlop={{
          top: 10,
          bottom: 10,
          left: 10,
          right: 10,
        }}
        onPress={this.props.onPress}
      >
        <Image
          resizeMode="contain"
          style={styles.filterIconStyle}
          source={Images.filterIconDotsFilled}
        />
      </TouchableOpacity>
    );
  }
}

FilterButton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default FilterButton;
