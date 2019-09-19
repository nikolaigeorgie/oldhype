import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Text, View, ScrollView } from 'react-native';
import styles from './styles';
import ProductDetailEntry from '../ProductDetailEntry';

class ProductBottomDetails extends Component {
  render() {
    if (this.props.isInfoExpanded) {
      return (
        <View style={styles.bottomDetailsContainer}>
          <View style={styles.infoContentContainer}>
            <ScrollView style={styles.detailsScrollView}>
              <Text style={styles.infoText}>
                {this.props.description === ''
                  ? 'No description available'
                  : this.props.description}
              </Text>
            </ScrollView>
            <ProductDetailEntry
              productKey="COLORWAY: "
              productValue={this.props.color}
            />
            <ProductDetailEntry
              productKey="RETAIL PRICE: "
              productValue={this.props.retail_price}
            />
            <ProductDetailEntry
              productKey="RELEASE DATE: "
              productValue={this.props.release_date}
            />
            <ProductDetailEntry
              productKey="SKU: "
              productValue={this.props.sku}
            />
          </View>
        </View>
      );
    }
    return null;
  }
}

ProductBottomDetails.propTypes = {
  isInfoExpanded: PropTypes.bool.isRequired,
  color: PropTypes.string,
  description: PropTypes.string,
  release_date: PropTypes.string,
  retail_price: PropTypes.string,
  sku: PropTypes.string,
};

ProductBottomDetails.defaultProps = {
  color: '',
  description: '',
  release_date: '',
  retail_price: '',
  sku: '',
};

export default ProductBottomDetails;
