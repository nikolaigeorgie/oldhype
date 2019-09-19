import React, { PureComponent } from 'react';
import { Text, View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import { Scaled } from '../../../../../themes';
import ColorFilledButton from '../../../Buttons/ColorFilledButton/index';
import styles from './styles';

class OfferModalView extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[styles.viewContainer, { opacity: this.props.opacity }]}
      >
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerText}>
            {'Are you sure you \n want to accept this offer?'}
          </Text>
        </View>
        <View style={styles.itemContentContainer}>
          <Image
            source={{ uri: this.props.photo }}
            style={styles.productPhoto}
            resizeMode="contain"
          />
          <Text style={styles.price}>${this.props.price}</Text>
        </View>
        <View style={styles.footerTextContainer}>
          <Text style={styles.footerText} numberOfLines={2}>
            {
              'Once you accept, you are confirming you \n have the product in hand and are ready to ship within 48 hours'
            }
          </Text>
        </View>
        <ColorFilledButton
          fontSize={Scaled.fontSize.h10}
          letterSpacing={0}
          onPress={this.props.acceptOffer}
          title="Accept"
          hasMaxWidth
          maxWidth={250}
        />
      </Animated.View>
    );
  }
}

OfferModalView.propTypes = {
  photo: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  toggleModal: PropTypes.func.isRequired,
  acceptOffer: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

export default OfferModalView;
