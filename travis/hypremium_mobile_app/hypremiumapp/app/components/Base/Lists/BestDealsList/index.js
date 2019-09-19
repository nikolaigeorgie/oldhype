import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import BestDealsListItem from '../../ListItems/BestDealsListItem';
import BestDealsListView from './Views';

const keyExtractor = item => `BestDealsList.${item.product_id}`;
const renderItem = item => <BestDealsListItem item={item.item} />;

class BestDealsList extends PureComponent {
  constructor(props) {
    super(props);

    this.onPressHeader = this.onPressHeader.bind(this);
  }

  /* TODO: Properly set up navigation to show all, need help from Nikolai */
  onPressHeader() {
    NavigationActions.showAll({
      headerText: 'Best Deals',
      data: this.props.bestDeals.map(item => item.product),
    });
  }

  render() {
    return (
      <BestDealsListView
        data={this.props.bestDeals}
        onPressHeader={this.onPressHeader}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

BestDealsList.propTypes = {
  bestDeals: PropTypes.arrayOf(
    PropTypes.shape({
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
    }),
  ).isRequired,
};

const mapStateToProps = state => ({
  bestDeals: state.analytics.deals.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(BestDealsList);
