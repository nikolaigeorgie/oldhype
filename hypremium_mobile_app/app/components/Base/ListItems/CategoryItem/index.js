import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import {
  GA_ACTIONS,
  GA_CATEGORIES,
  trackScreenEvent,
} from '../../../../lib/GoogleAnalytics';
import CategoryItemView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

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

    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.CategoryScreen,
        passProps: {
          item,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  render() {
    return (
      <CategoryItemView
        title={this.props.item.name}
        isV2={this.props.isV2}
        totalNewListings={this.props.item.total_new_listings}
        photo={this.props.item.photo_thumb}
        onPress={this.handleCategoryPress}
        isHorizontalList={this.props.isHorizontalList}
      />
    );
  }
}

CategoryItem.propTypes = {
  isV2: PropTypes.bool.isRequired,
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
  componentId: PropTypes.string.isRequired,
};

export default CategoryItem;
