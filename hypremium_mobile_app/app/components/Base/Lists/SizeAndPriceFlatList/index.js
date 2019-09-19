import React, { Component } from 'react';
import { TouchableOpacity, Text, FlatList, View } from 'react-native';
import { Answers } from 'react-native-fabric';
import PropTypes from 'prop-types';
import styles from './styles';
import Scaled from '../../../../themes/Scaled';

class SizeAndPriceFlatList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedSize: '',
    };

    this.createOffer = this.createOffer.bind(this);
    this.renderPrice = this.renderPrice.bind(this);
    this.renderSizesAndPrices = this.renderSizesAndPrices.bind(this);
  }

  createOffer() {
    // TODO toggle new modal for making offer
    // this.setState({ alertModalVisible: false });
    this.props.createOffer(this.state.selectedSize);
  }

  handleSizePress(item, isSoldOut) {
    const { size } = item;
    Answers.logAddToCart(
      item.asking_price,
      'USD',
      this.props.product.name,
      this.props.product.subcategory.name,
      `${this.props.product.id}`,
      { size },
    );

    if (isSoldOut) {
      return this.props.createOffer(size);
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
              minimumFontScale={0.2}
            >
              {size}
            </Text>
            {isSoldOut && <Text style={styles.soldOutText}>SOLD OUT</Text>}
          </View>

          <View style={styles.priceContainer}>
            {!isSoldOut && <Text style={styles.deadStockText}>DEADSTOCK</Text>}
            {this.renderPrice(isSoldOut, listings)}
          </View>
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
            MAKE OFFER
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
        style={styles.flatList}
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
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  selectSize: PropTypes.func.isRequired,
  createOffer: PropTypes.func.isRequired,
};

export default SizeAndPriceFlatList;
