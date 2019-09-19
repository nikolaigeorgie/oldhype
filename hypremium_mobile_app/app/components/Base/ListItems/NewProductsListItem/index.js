import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import NewProductsListItemView from './Views';

class NewProductsListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.handleOnPress = this.handleOnPress.bind(this);
  }

  handleOnPress() {} // TODO handle best deals list item press, should open to detailed view of that item

  render() {
    return (
      <NewProductsListItemView
        componentId={this.props.componentId}
        item={this.props.item}
        onPress={this.handleOnPress}
      />
    );
  }
}

NewProductsListItem.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default NewProductsListItem;
