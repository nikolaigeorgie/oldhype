import React, { Component } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import PropTypes from 'prop-types';
import SwiperModal from './SwiperModal/index';
import { Images } from '../../../../themes/index';
import styles from './styles';

class InfoButtonSwiperModal extends Component {
  render() {
    return (
      <View style={styles.containerView}>
        <TouchableOpacity
          style={styles.iconContainer}
          hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
          onPress={this.props.toggleModal}
        >
          <Image
            source={Images.infoIcon}
            style={styles.infoIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <SwiperModal {...this.props} />
      </View>
    );
  }
}

InfoButtonSwiperModal.propTypes = {
  pageInformation: PropTypes.arrayOf(PropTypes.string).isRequired,
  isVisible: PropTypes.bool.isRequired,
  toggleModal: PropTypes.func.isRequired,
};

export default InfoButtonSwiperModal;
