import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ClearBrandCardView from './ClearBrandView';

class ClearBrandCard extends PureComponent {
  render() {
    return (
      <ClearBrandCardView
        isWhite={this.props.isWhite}
        item={this.props.item}
        index={this.props.index}
        toggleListItem={this.props.toggleListItem}
        toggleImage={this.props.toggleImage}
      />
    );
  }
}

ClearBrandCard.propTypes = {
  isWhite: PropTypes.bool.isRequired,
  item: PropTypes.shape({ imageUrl: PropTypes.string }).isRequired,
  index: PropTypes.number.isRequired,
  toggleListItem: PropTypes.func.isRequired,
  toggleImage: PropTypes.number.isRequired,
};

export default ClearBrandCard;
