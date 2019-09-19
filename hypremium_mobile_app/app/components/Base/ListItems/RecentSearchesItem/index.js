import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import RecentSearchesBrandAndTextView from './Views/RecentSearchesBrandAndTextView';
import RecentSearchesItemPlainView from './Views/RecentSearchesItemPlainView';
import RecentSearchesItemBrandAndCatView from './Views/RecentSearchesItemBrandAndCatView';

const ANIMATION_TO_DELETE_SPEED = 300;

class RecentSearchesItem extends PureComponent {
  constructor(props) {
    super(props);
    this.closeModal = this.closeModal.bind(this);
    this.handleDeleteSearchEntry = this.handleDeleteSearchEntry.bind(this);
    this.removeSearchItemFromState = this.removeSearchItemFromState.bind(this);
    this.itemVisibility = new Animated.Value(1);
  }

  closeModal() {
    const { query } = this.props.item;
    this.props.closeModal(query);
  }

  handleDeleteSearchEntry() {
    Animated.timing(this.itemVisibility, {
      toValue: 0,
      duration: ANIMATION_TO_DELETE_SPEED,
    }).start(this.removeSearchItemFromState);
  }

  removeSearchItemFromState() {
    const { id } = this.props.item;
    this.props.onDelete(id);
  }

  renderViewBasedOnQuery() {
    const {
      hasBrand,
      hasCategory,
      brand,
      category,
      image,
      query,
    } = this.props.item;

    if (hasBrand && hasCategory) {
      return (
        <RecentSearchesItemBrandAndCatView
          brand={brand}
          category={category}
          image={image}
          closeModal={this.closeModal}
          deleteSearchQuery={this.handleDeleteSearchEntry}
          itemVisibility={this.itemVisibility}
        />
      );
    } else if (hasBrand) {
      return (
        <RecentSearchesBrandAndTextView
          brand={brand}
          query={query}
          image={image}
          closeModal={this.closeModal}
          deleteSearchQuery={this.handleDeleteSearchEntry}
          itemVisibility={this.itemVisibility}
        />
      );
    }

    return (
      <RecentSearchesItemPlainView
        searchText={query}
        closeModal={this.closeModal}
        deleteSearchQuery={this.handleDeleteSearchEntry}
        itemVisibility={this.itemVisibility}
      />
    );
  }

  render() {
    return this.renderViewBasedOnQuery();
  }
}

RecentSearchesItem.propTypes = {
  onDelete: PropTypes.func.isRequired,
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    hasBrand: PropTypes.bool.isRequired,
    hasCategory: PropTypes.bool.isRequired,
    brand: PropTypes.string,
    category: PropTypes.string,
    image: PropTypes.string,
    query: PropTypes.string.isRequired,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default RecentSearchesItem;
