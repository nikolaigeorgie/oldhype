import React, { PureComponent } from 'react';
import { Text, View, Animated } from 'react-native';
import FastImage from 'react-native-fast-image';
import PropTypes from 'prop-types';
import styles from './styles';
import ColorFilledButton from '../../../Buttons/ColorFilledButton';
import OfferModal from '../../../Modals/OfferModal';
import { unabbreviateSize } from '../../../../../lib/utils/ProductUtils';

class OffersListItemView extends PureComponent {
  render() {
    const { transitionAnimation, index } = this.props;
    const {
      size,
      charge_amount: chargeAmount,
      listing: {
        product: { name: title, photos_thumb: photosThumb },
      },
    } = this.props.item;

    return (
      <Animated.View style={[styles.mainContainer, transitionAnimation(index)]}>
        <Animated.View style={styles.container}>
          <View style={styles.headerContainer}>
            <Text style={styles.name} numberOfLines={2} adjustsFontSizeToFit>
              {title}
            </Text>
            <Text style={styles.size}>{unabbreviateSize(size)}</Text>
          </View>

          <View style={styles.imageContainer}>
            <FastImage
              source={{ uri: photosThumb[0] }}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
          <View style={styles.footer}>
            <Text
              style={styles.offerHeaderText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.4}
            >
              Highest Offer
            </Text>
            <Text
              style={styles.offerText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.4}
            >
              ${chargeAmount / 100}
            </Text>
            <View style={styles.acceptButtonContainer}>
              <ColorFilledButton
                title="ACCEPT"
                onPress={this.props.toggleModal}
                hasMaxWidth
                maxWidth={250}
              />
            </View>
          </View>

          <OfferModal
            isVisible={this.props.acceptModalIsVisible}
            toggleModal={this.props.toggleModal}
            price={chargeAmount / 100}
            photo={photosThumb[0]}
            item={this.props.item}
          />
        </Animated.View>
      </Animated.View>
    );
  }
}

OffersListItemView.propTypes = {
  index: PropTypes.number.isRequired,
  transitionAnimation: PropTypes.func.isRequired,
  item: PropTypes.shape({
    size: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    charge_amount: PropTypes.number.isRequired,
    listing: PropTypes.shape({
      product: PropTypes.shape({
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
        name: PropTypes.string.isRequired,
      }),
    }).isRequired,
  }).isRequired,
  acceptModalIsVisible: PropTypes.bool.isRequired,
  toggleModal: PropTypes.func.isRequired,
};

export default OffersListItemView;
