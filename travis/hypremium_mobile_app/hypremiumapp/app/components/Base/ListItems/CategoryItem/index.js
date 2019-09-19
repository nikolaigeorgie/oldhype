import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import {
  GA_ACTIONS,
  GA_CATEGORIES,
  trackScreenEvent,
} from '../../../../lib/GoogleAnalytics';
import CategoryItemView from './Views';

class CategoryItem extends PureComponent {
  constructor(props) {
    super(props);
    this.handleCategoryPress = this.handleCategoryPress.bind(this);
  }

  handleCategoryPress() {
    const { item } = this.props;
    const { viewPressed: category } = GA_CATEGORIES;
    const { viewCategory: action } = GA_ACTIONS;
    const payload = {
      label: item.name,
    };

    trackScreenEvent(category, action, payload);
    NavigationActions.category({
      item,
    });
  }

  render() {
    return (
      <CategoryItemView
        title={this.props.item.name}
        totalNewListings={this.props.item.total_new_listings}
        photo={this.props.item.photo_thumb}
        onPress={this.handleCategoryPress}
        isHorizontalList={this.props.isHorizontalList}
      />
    );
  }
}

CategoryItem.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    photo_thumb: PropTypes.string.isRequired,
    total_views: PropTypes.number.isRequired,
    daily_views: PropTypes.number.isRequired,
    weekly_views: PropTypes.number.isRequired,
    total_new_listings: PropTypes.number.isRequired,
  }).isRequired,
  isHorizontalList: PropTypes.bool.isRequired,
};

export default CategoryItem;
