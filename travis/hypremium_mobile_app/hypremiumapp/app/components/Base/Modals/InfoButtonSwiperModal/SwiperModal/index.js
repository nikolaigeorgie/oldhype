import React, { Component } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import PropTypes from 'prop-types';
import Swiper from 'react-native-swiper';
import Modal from 'react-native-modal';
import { Images } from '../../../../../themes/index';
import CreditCardAnimation from '../../../../Lottie/CreditCardAnimation/index';
import styles from './styles';

class SwiperModal extends Component {
  render() {
    return (
      <Modal
        style={styles.modalContainer}
        isVisible={this.props.isVisible}
        onBackdropPress={this.props.toggleModal}
        animationIn="slideInDown"
        animationOut="slideOutUp"
        transparent
      >
        <View style={{ flex: 1 }} />
        <View style={styles.modal}>
          <TouchableOpacity
            onPress={this.props.toggleModal}
            style={styles.exitButton}
            hitSlop={{ top: 20, bottom: 25, left: 25, right: 20 }}
          >
            <Image source={Images.xIcon} style={styles.xIcon} />
          </TouchableOpacity>
          <View style={styles.titleAndImage}>
            <Text style={styles.title}>Cashing Out</Text>
            <View style={styles.image}>
              <CreditCardAnimation delay={300} />
            </View>
          </View>
          <Swiper
            style={styles.wrapper}
            showsButtons={false}
            dot={<View style={styles.dot} />}
            activeDot={<View style={styles.activeDot} />}
            loop={false}
            bounces
          >
            {this.props.pageInformation.map(page => (
              <View style={styles.pageContainer} key={`${page.title}`}>
                <Text style={styles.pageBody}>{page}</Text>
              </View>
            ))}
          </Swiper>
        </View>
        <View style={{ flex: 1 }} />
      </Modal>
    );
  }
}

SwiperModal.propTypes = {
  pageInformation: PropTypes.arrayOf(PropTypes.string).isRequired,
  isVisible: PropTypes.bool.isRequired,
  toggleModal: PropTypes.func.isRequired,
};

export default SwiperModal;
