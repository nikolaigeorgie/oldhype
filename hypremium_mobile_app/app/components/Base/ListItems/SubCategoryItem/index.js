import React, { PureComponent } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import whiteStyles from './whiteStyles';
import darkStyles from './darkStyles';
import {
  trackScreenEvent,
  GA_ACTIONS,
  GA_CATEGORIES,
} from '../../../../lib/GoogleAnalytics';

class SubCategoryItem extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      selected: false,
    };
    this.selectItem = this.selectItem.bind(this);
  }

  selectItem() {
    const { viewPressed: category } = GA_CATEGORIES;
    const { viewSubCategory: action } = GA_ACTIONS;
    const payload = {
      label: this.props.item.name,
    };
    trackScreenEvent(category, action, payload);
    this.setState({ selected: !this.state.selected });
    this.props.onPress(this.props.item.id);
  }

  render() {
    const { name, total_new_listings: totalNewListings } = this.props.item;
    const { selected } = this.state;
    const styles = selected ? darkStyles : whiteStyles;

    return (
      <TouchableOpacity style={styles.container} onPress={this.selectItem}>
        <Text
          style={styles.title}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          {name}
        </Text>
        <Text
          style={styles.productCount}
        >{`${totalNewListings} Products`}</Text>
      </TouchableOpacity>
    );
  }
}

SubCategoryItem.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    total_new_listings: PropTypes.number.isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
};

export default SubCategoryItem;
