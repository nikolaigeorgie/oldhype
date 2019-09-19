import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import BestDealsListItemView from './Views';

class BestDealsListItem extends PureComponent {
  render() {
    return <BestDealsListItemView {...this.props} />;
  }
}

BestDealsListItem.propTypes = {
  item: PropTypes.shape({
    current_price: PropTypes.number.isRequired,
    discount: PropTypes.number.isRequired,
    product: PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default BestDealsListItem;
