import React, { PureComponent } from 'react';
import { ScrollView, View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ProductsList from '../../../../Lists/ProductsList';

class FeaturedContent extends PureComponent {
  render() {
    const { content, products } = this.props;

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.featuredContainer}
      >
        <View style={styles.featuredHeader}>
          <Text style={styles.productName}>{content.title}</Text>
          <Image style={styles.brandLogo} source={{ uri: content.logo }} />
        </View>
        <View>
          <Text style={styles.category}>{content.subcategory.name}</Text>
          <Text style={styles.description}>{content.description}</Text>
        </View>
        <View style={styles.productContainer}>
          <ProductsList products={products} />
        </View>
      </ScrollView>
    );
  }
}

FeaturedContent.propTypes = {
  content: PropTypes.shape({
    title: PropTypes.string,
    logo: PropTypes.string,
    description: PropTypes.string,
    subcategory: PropTypes.shape({
      name: PropTypes.string,
    }),
  }).isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
};
export default FeaturedContent;
