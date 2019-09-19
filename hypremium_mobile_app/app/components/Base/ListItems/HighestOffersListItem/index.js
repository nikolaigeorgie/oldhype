import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import HighestOffersListItemView from './Views';

class HighestOffersListItem extends PureComponent {
  render() {
    return (
      <HighestOffersListItemView
        item={this.props.item}
        componentId={this.props.componentId}
        isHorizontalList={this.props.isHorizontalList}
      />
    );
  }
}

HighestOffersListItem.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    highest_offer: PropTypes.number.isRequired,
  }).isRequired,
  isHorizontalList: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default HighestOffersListItem;
