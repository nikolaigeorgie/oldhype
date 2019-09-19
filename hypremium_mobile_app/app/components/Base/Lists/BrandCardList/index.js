import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import BrandsCard from '../../ListItems/BrandsCard/index';
import BrandCardListView from './Views/index';

const keyExtractor = item => `BrandCardList.${item.id}`;

class BrandCardList extends PureComponent {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }

  renderItem(item) {
    return <BrandsCard componentId={this.props.componentId} item={item.item} />;
  }

  render() {
    return (
      <BrandCardListView
        brands={this.props.brands}
        keyExtractor={keyExtractor}
        renderItem={this.renderItem}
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
  componentId: PropTypes.string.isRequired,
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
