import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import NewProductsListView from './Views';
import NewProductsListItem from '../../ListItems/NewProductsListItem';

const keyExtractor = item => `NewProductsList.${item.id}`;

class NewProductsList extends PureComponent {
  constructor(props) {
    super(props);

    this.onPressHeader = this.onPressHeader.bind(this);
    this.renderItem = this.renderItem.bind(this);
  }

  onPressHeader() {
    NavigationActions.showAll({ headerText: 'New Products' });
  }

  renderItem(item) {
    return <NewProductsListItem item={item.item} />;
  }

  render() {
    return (
      <NewProductsListView
        data={this.props.newProducts}
        onPressHeader={this.onPressHeader}
        renderItem={this.renderItem}
        keyExtractor={keyExtractor}
        horizontal={this.props.horizontal}
      />
    );
  }
}

NewProductsList.propTypes = {
  newProducts: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
  horizontal: PropTypes.bool,
};

NewProductsList.defaultProps = {
  horizontal: true,
};

const mapStateToProps = state => ({
  newProducts: state.inventory.products.newestProducts.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(NewProductsList);
