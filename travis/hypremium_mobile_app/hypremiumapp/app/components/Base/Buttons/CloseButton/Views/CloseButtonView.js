import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity } from 'react-native';
import Image from 'react-native-fast-image';
import Images from '../../../../../themes/Images';
import styles from './styles';

const HIT_SLOP_LEEWAY = 20;

class CloseButtonView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.toggleModal}
        style={styles.container}
        hitSlop={{
          top: HIT_SLOP_LEEWAY,
          bottom: HIT_SLOP_LEEWAY,
          left: HIT_SLOP_LEEWAY,
          right: HIT_SLOP_LEEWAY,
        }}
      >
        <Image
          source={Images.xIcon}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

CloseButtonView.propTypes = {
  toggleModal: PropTypes.func.isRequired,
};

export default CloseButtonView;
