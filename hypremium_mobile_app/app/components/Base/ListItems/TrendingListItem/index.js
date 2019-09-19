import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import TrendingListItemView from './Views';

class TrendingListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.showProductDetails = this.showProductDetails.bind(this);
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
  }

  showProductDetails() {
    if (!this.lightBox) return;
    this.lightBox.getWrappedInstance().showProductDetails();
  }

  registerLightBoxRef(ref) {
    this.lightBox = ref;
  }

  render() {
    return (
      <TrendingListItemView
        item={this.props.item}
        index={this.props.index}
        componentId={this.props.componentId}
        showProductDetails={this.showProductDetails}
        registerLightBoxRef={this.registerLightBoxRef}
      />
    );
  }
}

TrendingListItem.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default TrendingListItem;
