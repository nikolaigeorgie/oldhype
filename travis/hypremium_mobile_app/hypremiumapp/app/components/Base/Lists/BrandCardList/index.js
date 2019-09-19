import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import BrandsCard from '../../ListItems/BrandsCard/index';
import BrandCardListView from './Views/index';

const keyExtractor = item => `BrandCardList.${item.id}`;
const renderItem = item => <BrandsCard item={item.item} />;

class BrandCardList extends PureComponent {
  render() {
    return (
      <BrandCardListView
        brands={this.props.brands}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    );
  }
}

BrandCardList.propTypes = {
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
};

BrandCardList.defaultProps = {
  brands: [],
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(BrandCardList);
