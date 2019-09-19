import React, { Component } from 'react';
import { TouchableOpacity, Text, FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import AppleAlertModal from '../../Modals/AppleAlertModal';
import GetNotified from '../../../GetNotified';

class SizeAndPriceFlatList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      alertModalVisible: false,
      selectedSize: '',
    };

    this.toggleAlert = this.toggleAlert.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.createOffer = this.createOffer.bind(this);
    this.renderPrice = this.renderPrice.bind(this);
    this.renderSizesAndPrices = this.renderSizesAndPrices.bind(this);
  }

  toggleAlert(selectedSize) {
    this.setState({
      selectedSize,
      alertModalVisible: !this.state.alertModalVisible,
    });
  }

  closeModal() {
    this.setState({ alertModalVisible: !this.state.alertModalVisible });
  }

  createOffer() {
    this.setState({ alertModalVisible: false });
    this.props.createOffer(this.state.selectedSize);
  }

  handleSizePress(item, isSoldOut) {
    const { size } = item;
    if (isSoldOut) {
      return this.props.makeOfferPressed
        ? this.props.createOffer(size)
        : this.toggleAlert(size);
    }
    return this.props.selectSize(item);
  }

  renderSizesAndPrices({ item }) {
    const { size, listings } = item;

    const lowestPrice =
      listings.length > 0 ? `$${listings[0].asking_price}` : 'SOLD OUT';
    const isSoldOut = lowestPrice === 'SOLD OUT';
    const textSizeStyling = isSoldOut ? styles.disabledText : styles.sizeText;

    return (
      <View style={styles.priceAndSizeContainer}>
        <TouchableOpacity
          onPress={() => this.handleSizePress(item, isSoldOut)}
          style={styles.priceAndSizeButtonContainer}
        >
          <View style={styles.sizeContainer}>
            <Text
              style={textSizeStyling}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.4}
            >
              {size}
            </Text>
            {isSoldOut && <Text style={styles.soldOutText}>SOLD OUT</Text>}
          </View>

          <View style={styles.priceContainer}>
            {!isSoldOut && <Text style={styles.deadStockText}>DEADSTOCK</Text>}
            {this.renderPrice(isSoldOut, listings)}
          </View>

          <AppleAlertModal
            modalVisibility={this.state.alertModalVisible}
            closeModal={this.closeModal}
          >
            <GetNotified
              selectedSize={this.state.selectedSize}
              productId={this.props.productId}
              offerPressed={this.createOffer}
              closeModal={this.closeModal}
            />
          </AppleAlertModal>
        </TouchableOpacity>
      </View>
    );
  }

  renderPrice(isSoldOut, listings) {
    if (isSoldOut) {
      return (
        <View style={styles.getNotifiedButton}>
          <Text
            style={styles.getNotifiedText}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
            numberOfLines={1}
          >
            {this.props.makeOfferPressed ? 'MAKE OFFER' : 'NOTIFY ME'}
          </Text>
        </View>
      );
    }

    return (
      <Text style={styles.priceText}>{`$${listings[0].asking_price}`}</Text>
    );
  }

  render() {
    return (
      <FlatList
        data={this.props.data}
        renderItem={this.renderSizesAndPrices}
        keyExtractor={item => item.size}
        contentContainerStyle={styles.flatListContainer}
        style={{ width: '100%', height: '100%' }}
        contentInset={{ bottom: 30 }}
      />
    );
  }
}

SizeAndPriceFlatList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      listings: PropTypes.arrayOf(
        PropTypes.shape({
          asking_price: PropTypes.number.isRequired,
        }),
      ).isRequired,
    }),
  ).isRequired,
  selectSize: PropTypes.func.isRequired,
  productId: PropTypes.number.isRequired,
  createOffer: PropTypes.func.isRequired,
  makeOfferPressed: PropTypes.bool.isRequired,
};

export default SizeAndPriceFlatList;
