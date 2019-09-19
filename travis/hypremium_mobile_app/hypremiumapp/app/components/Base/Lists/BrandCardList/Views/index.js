import React, { PureComponent } from 'react';
import { View, FlatList } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class BrandCardListView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <FlatList
          contentContainerStyle={styles.flatListContainer}
          data={this.props.brands}
          keyExtractor={this.props.keyExtractor}
          renderItem={this.props.renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  }
}

BrandCardListView.propTypes = {
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      logo_circle: PropTypes.string.isRequired,
      product_photo: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      total_views: PropTypes.number.isRequired,
      daily_views: PropTypes.number.isRequired,
      weekly_views: PropTypes.number.isRequired,
      total_new_listings: PropTypes.number.isRequired,
    }),
  ),
  keyExtractor: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
};

BrandCardListView.defaultProps = {
  brands: [],
};

export default BrandCardListView;
