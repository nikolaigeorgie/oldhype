import React, { Component } from 'react';
import { View, FlatList } from 'react-native';
import { connect } from 'react-redux';
import RelatedCard from '../../ListItems/RelatedCard/index';
import { indexFilteredProducts } from '../../../../redux/Inventory/Products/actions';
import { reportError } from '../../../../redux/Errors/actions';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';
import styles from './styles';

class RelatedProducts extends Component {
  constructor(props) {
    super(props);

    this.state = {
      relatedProducts: [],
      loading: false,
    };
  }

  componentDidMount() {
    this.fetchRelatedProducts();
  }

  async fetchRelatedProducts() {
    const { dispatch, subcategoryId, brandId } = this.props;

    this.setState({ loading: true });

    try {
      const relatedProducts = await dispatch(
        indexFilteredProducts({
          subcategories: subcategoryId,
          brands: brandId,
          availability: 'all',
        }),
      );

      this.setState({ relatedProducts, loading: false });
    } catch (err) {
      await dispatch(reportError(err));
      this.setState({ loading: false });
    }
  }

  renderItem(item, index) {
    return (
      <RelatedCard item={item} key={index} index={`RelatedProduct${index}`} />
    );
  }

  renderProducts() {
    if (this.state.loading) {
      return <SimpleLoaderSmall />;
    }

    return (
      <FlatList
        style={styles.productFlatList}
        data={this.state.relatedProducts}
        contentContainerStyle={styles.contentContainerStyle}
        keyExtractor={item => `RelatedProducts.${item.id}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => this.renderItem(item, index)}
      />
    );
  }

  render() {
    return <View style={styles.container}>{this.renderProducts()}</View>;
  }
}

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(RelatedProducts);
